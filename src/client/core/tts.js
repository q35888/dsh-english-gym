import { useEffect, useState } from 'react'
import { API } from './api.js'
import { store } from './store.js'

const MAX_BLOB_CACHE = 80
const ERROR_DISPLAY_MS = 3500
const blobCache = new Map()
const listeners = new Set()

let sentenceJob = null
let activeAbort = null
let activeSeq = 0
let state = { activeKey: '', status: 'idle', error: '' }

function emit() {
  for (const fn of Array.from(listeners)) {
    try {
      fn()
    } catch {
      /* ignore */
    }
  }
}

function setState(patch) {
  state = { ...state, ...patch }
  emit()
}

export function getTtsState() {
  return state
}

export function subscribeTts(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function useTtsState() {
  const [snap, setSnap] = useState(() => state)
  useEffect(() => subscribeTts(() => setSnap(state)), [])
  return snap
}

function cacheKeyFor({ text, wordId, content = 'word', accent, rate }) {
  return `${accent}|${rate}|${wordId ? 'wid:' + content + ':' + wordId : 'txt:' + text}`
}

function getCachedBlobUrl(cacheKey) {
  const url = blobCache.get(cacheKey)
  if (!url) return ''
  // 刷新 LRU 顺序
  blobCache.delete(cacheKey)
  blobCache.set(cacheKey, url)
  return url
}

function setCachedBlobUrl(cacheKey, url) {
  if (blobCache.has(cacheKey)) return
  if (blobCache.size >= MAX_BLOB_CACHE) {
    const oldestKey = blobCache.keys().next().value
    if (oldestKey !== undefined) {
      const oldUrl = blobCache.get(oldestKey)
      blobCache.delete(oldestKey)
      try {
        if (oldUrl && typeof URL !== 'undefined') URL.revokeObjectURL(oldUrl)
      } catch {
        /* ignore */
      }
    }
  }
  blobCache.set(cacheKey, url)
}

/** 一次只准备当前题的例句。提交会打断听写，但不应取消同题的合成。 */
export function prefetchWordSentence(wordId, accent, rate) {
  if (!wordId || store.settings.ttsEnabled === false) return
  const params = { wordId, content: 'sentence', accent, rate }
  const key = cacheKeyFor(params)
  sentenceJob?.cancel()
  if (blobCache.has(key)) return
  const ac = new AbortController()
  function cancel() {
    if (sentenceJob !== job) return
    sentenceJob = null
    ac.abort()
  }
  const job = { key, cancel }
  sentenceJob = job
  // 失败由正式朗读时重试，后台不占用播放器，也不向用户报错。
  job.ready = fetchAudioUrl({ ...params, signal: ac.signal }).catch(() => '').finally(() => {
    if (sentenceJob === job) sentenceJob = null
  })
  return cancel
}

export function clearTtsMemoryCache() {
  sentenceJob?.cancel()
  for (const url of blobCache.values()) {
    try {
      if (url && typeof URL !== 'undefined') URL.revokeObjectURL(url)
    } catch {
      /* ignore */
    }
  }
  blobCache.clear()
}

/** 只停止前台播放及其分段下载，单词例句由题卡单独取消。 */
export function stopTts() {
  activeSeq += 1
  if (activeAbort) {
    activeAbort.abort()
    activeAbort = null
  }
  if (state.activeKey || state.status !== 'idle') {
    setState({ activeKey: '', status: 'idle', error: '' })
  }
}

async function fetchAudioUrl({ text, wordId, content, accent, rate, signal }) {
  const cacheKey = cacheKeyFor({ text, wordId, content, accent, rate })
  const hit = getCachedBlobUrl(cacheKey)
  if (hit) return hit

  const payload = { accent, rate }
  // 揭晓后的题号只用于匹配缓存，服务器可能已删题。
  if (wordId && !text) {
    payload.wordId = wordId
    if (content === 'sentence') payload.content = content
  } else payload.text = text

  const res = await fetch(API + '/tts', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  })
  if (!res.ok) {
    let errMsg = '语音朗读失败'
    try {
      const data = await res.json()
      if (data && data.error) errMsg = data.error
    } catch {
      /* ignore */
    }
    throw new Error(errMsg)
  }
  const blob = await res.blob()
  // 迟到的请求不再创建或回填音频地址。
  if (signal.aborted) throw signal.reason
  if (!blob || blob.size < 64) {
    throw new Error('语音数据为空')
  }
  const url = URL.createObjectURL(blob)
  setCachedBlobUrl(cacheKey, url)
  return url
}

function normalizePlayError(err) {
  const name = String(err?.name || '')
  const msg = String(err?.message || '')
  if (name === 'NotAllowedError' || /user didn't interact|autoplay/i.test(msg)) {
    return new Error('浏览器拦截了自动播放，请先点击页面后再试听')
  }
  if (name === 'NotSupportedError') {
    return new Error('当前浏览器不支持该音频格式')
  }
  if (err && typeof err === 'object' && msg) return err
  return err instanceof Error ? err : new Error('音频播放失败')
}

function playBlobUrl(url, signal, key) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return resolve(false)
    if (typeof Audio === 'undefined') return reject(new Error('当前环境不支持音频播放'))

    // 旧 play() 的回调或媒体事件只能触及旧实例，不能影响后来点播的语音。
    const audio = new Audio()
    let settled = false
    function releaseMedia() {
      try {
        if (typeof audio.removeAttribute === 'function') audio.removeAttribute('src')
      } catch {
        /* ignore */
      }
    }
    function finish(completed, error) {
      if (settled) return
      settled = true
      signal.removeEventListener('abort', onAbort)
      audio.onended = audio.onerror = null
      releaseMedia()
      if (error) reject(error)
      else resolve(completed)
    }
    function onAbort() {
      finish(false)
      audio.pause()
    }
    signal.addEventListener('abort', onAbort, { once: true })
    audio.onended = () => finish(true)
    audio.onerror = () => finish(false, new Error('音频解码或播放失败'))
    try {
      audio.src = url
      Promise.resolve(audio.play()).then(
        () => {
          if (!settled) setState({ activeKey: key, status: 'playing', error: '' })
        },
        (err) => finish(false, normalizePlayError(err)),
      )
    } catch (err) {
      finish(false, normalizePlayError(err))
    }
  })
}

/**
 * 播放单段英文语音；若正在播放同一 key，默认切换为停止。
 * `toggle = false` 适用于自动朗读，避免重复触发反而关闭。
 */
export async function playTts({
  key,
  text = '',
  wordId = '',
  content = 'word',
  accent = '',
  rate = '',
  force = false,
  toggle = true,
} = {}) {
  const s = (store && store.settings) || {}
  if (!force && s.ttsEnabled === false) return false

  const cleanText = String(text || '').trim()
  const cleanWordId = String(wordId || '').trim()
  if (!cleanText && !cleanWordId) return false

  const effAccent = accent || s.ttsAccent || 'us'
  const effRate = rate || s.ttsRate || 'normal'
  const itemKey = key || cacheKeyFor({ text: cleanText, wordId: cleanWordId, content, accent: effAccent, rate: effRate })

  if (toggle && state.activeKey === itemKey && (state.status === 'loading' || state.status === 'playing')) {
    stopTts()
    return false
  }

  stopTts()
  const seq = ++activeSeq
  const ac = new AbortController()
  activeAbort = ac
  setState({ activeKey: itemKey, status: 'loading', error: '' })

  try {
    const params = { text: cleanText, wordId: cleanWordId, content, accent: effAccent, rate: effRate }
    // 快答或出题听整句时，共用正在下载的录音。等待期间切题，不再发起重试。
    const prepared = sentenceJob?.key === cacheKeyFor(params) ? await sentenceJob.ready : ''
    if (seq !== activeSeq || ac.signal.aborted) return false
    const url = prepared || await fetchAudioUrl({ ...params, signal: ac.signal })
    if (seq !== activeSeq || ac.signal.aborted) return false
    const completed = await playBlobUrl(url, ac.signal, itemKey)
    if (!completed || seq !== activeSeq) return false
    activeAbort = null
    setState({ activeKey: '', status: 'idle', error: '' })
    return true
  } catch (err) {
    if (seq !== activeSeq || ac.signal.aborted) return false
    activeAbort = null
    setState({ activeKey: itemKey, status: 'error', error: (err && err.message) || '朗读失败' })
    setTimeout(() => {
      if (seq === activeSeq && state.status === 'error') {
        setState({ activeKey: '', status: 'idle', error: '' })
      }
    }, ERROR_DISPLAY_MS)
    return false
  }
}

/**
 * 按段落顺序朗读长文（如今日文章），并在播放当前段时预取下一段以消除段间停顿。
 */
export async function playTtsSequence({ key, items = [], accent = '', rate = '', force = false } = {}) {
  const s = (store && store.settings) || {}
  if (!force && s.ttsEnabled === false) return false

  const list = (Array.isArray(items) ? items : []).map((t) => String(t || '').trim()).filter(Boolean)
  if (!list.length) return false

  const effAccent = accent || s.ttsAccent || 'us'
  const effRate = rate || s.ttsRate || 'normal'
  const seqKey = key || `seq:${effAccent}:${effRate}:${list[0].slice(0, 32)}`

  if (state.activeKey === seqKey && (state.status === 'loading' || state.status === 'playing')) {
    stopTts()
    return false
  }

  stopTts()
  const seq = ++activeSeq
  const ac = new AbortController()
  activeAbort = ac
  setState({ activeKey: seqKey, status: 'loading', error: '' })

  try {
    // 立即接住预取错误，等上一段读完再报告；不跳段，也没有悬空的 rejection。
    const prefetch = (text) => fetchAudioUrl({ text, accent: effAccent, rate: effRate, signal: ac.signal })
      .then((url) => ({ url }), (error) => ({ error }))
    let next = prefetch(list[0])
    for (let i = 0; i < list.length; i += 1) {
      if (i > 0) setState({ activeKey: seqKey, status: 'loading', error: '' })
      const clip = await next
      if (seq !== activeSeq || ac.signal.aborted) return false
      if ('error' in clip) throw clip.error
      if (i + 1 < list.length) next = prefetch(list[i + 1])
      const completed = await playBlobUrl(clip.url, ac.signal, seqKey)
      if (!completed || seq !== activeSeq) return false
    }

    if (seq === activeSeq) {
      activeAbort = null
      setState({ activeKey: '', status: 'idle', error: '' })
    }
    return true
  } catch (err) {
    if (seq !== activeSeq || ac.signal.aborted) return false
    ac.abort() // 当前段失败后，不再需要下一段的在途请求。
    activeAbort = null
    setState({ activeKey: seqKey, status: 'error', error: (err && err.message) || '朗读失败' })
    setTimeout(() => {
      if (seq === activeSeq && state.status === 'error') {
        setState({ activeKey: '', status: 'idle', error: '' })
      }
    }, ERROR_DISPLAY_MS)
    return false
  }
}
