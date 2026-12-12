import { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '#client/core/api.js'
import { useIsoLayoutEffect } from '#client/core/hooks.js'
import { isEditableElement } from '#client/core/text.js'
import { shallowEqual, store, useSharedSelector } from '#client/core/store.js'
import { playTts, stopTts } from '#client/core/tts.js'
import { popElement } from '#client/components/motion.js'
import { focusWordInput } from './wordFocus.js'
import { playWordAnswer, wordListenTarget } from './wordSpeech.js'
import { shortBankName } from './wordSrsFormat.js'

const PHONETIC_NEXT = {
  ipa: 'both',
  both: 'respelling',
  respelling: 'ipa',
}

const cachedWord = {
  item: null,
  cells: [],
  res: null,
  revealed: false,
  revealedEver: false,
  mode: 'smart',
  srsStats: null,
  bankRev: 0,
}

let lastConsumedWordReqTick = 0

export function useWordPractice({ open = true, bankRev = 0 } = {}) {
  const {
    wordModeRequest,
    statsWordSrs,
    statsWordBankName,
    firstLetterHint,
    phoneticMode,
    wordBankRev,
    ttsEnabled,
    ttsAutoWord,
    ttsWordContent,
  } = useSharedSelector(
    (s) => ({
      wordModeRequest: s.wordModeRequest,
      statsWordSrs: s.stats && s.stats.wordSrs,
      statsWordBankName: s.stats && s.stats.wordBank && s.stats.wordBank.name,
      firstLetterHint: Boolean(s.settings && s.settings.wordFirstLetterHint),
      phoneticMode: (s.settings && s.settings.phoneticMode) || 'ipa',
      wordBankRev: s.wordBankRev || 0,
      ttsEnabled: !(s.settings && s.settings.ttsEnabled === false),
      ttsAutoWord: (s.settings && s.settings.ttsAutoWord) || 'after',
      ttsWordContent: s.settings.ttsWordContent || 'word',
    }),
    shallowEqual,
  )
  const effectiveBankRev = bankRev || wordBankRev
  const [item, setItem] = useState(() => cachedWord.item)
  const [cells, setCells] = useState(() => cachedWord.cells)
  const [res, setRes] = useState(() => cachedWord.res)
  const [revealed, setRevealed] = useState(() => cachedWord.revealed)
  const [busy, setBusy] = useState(false)
  const [rateBusy, setRateBusy] = useState(false)
  const [error, setError] = useState('')
  const [mode, setMode] = useState(() => cachedWord.mode)
  const [srsStats, setSrsStats] = useState(() => cachedWord.srsStats)
  const refs = useRef([])
  const reqGenRef = useRef(0)
  const abortRef = useRef(null)
  const revealedEverRef = useRef(cachedWord.revealedEver)
  const lastAutoBeforeIdRef = useRef(cachedWord.item?.id || '')
  const speechRound = useRef(0)
  const cancelSpeech = useCallback(() => {
    speechRound.current += 1
    stopTts()
  }, [])
  // 切页和收起时，面板负责停音；已发出的判题请求即使迟到也不得重启播放。
  useIsoLayoutEffect(() => () => { speechRound.current += 1 }, [open])
  const speakAnswer = useCallback((id, result, revealed, round) => {
    const current = () => store.open && round === speechRound.current
    if (!current()) return
    stopTts()
    void playWordAnswer(id, result, revealed, store.settings, playTts, current)
  }, [])
  const modeRef = useRef(mode)
  modeRef.current = mode
  const cellsRef = useRef(cells)
  cellsRef.current = cells

  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort()
    }
  }, [])

  useEffect(() => {
    cachedWord.item = item
    cachedWord.cells = cells
    cachedWord.res = res
    cachedWord.revealed = revealed
    cachedWord.revealedEver = revealedEverRef.current
    cachedWord.mode = mode
    cachedWord.srsStats = srsStats
  }, [item, cells, res, revealed, mode, srsStats])

  const load = useCallback(async (requestedMode) => {
    // 在取下一题之前同步停播，不等网络往返。
    cancelSpeech()
    const gen = ++reqGenRef.current
    if (abortRef.current) abortRef.current.abort()
    const ac = new AbortController()
    abortRef.current = ac
    const targetMode =
      requestedMode === 'review' || requestedMode === 'new' || requestedMode === 'smart'
        ? requestedMode
        : modeRef.current
    setBusy(true)
    setRateBusy(false)
    setError('')
    setRes(null)
    setRevealed(false)
    revealedEverRef.current = false
    try {
      const data = await api('/word/next', {
        method: 'POST',
        body: JSON.stringify({ mode: targetMode }),
        signal: ac.signal,
      })
      if (gen !== reqGenRef.current || ac.signal.aborted) return
      if (data.srsStats) {
        setSrsStats(data.srsStats)
        store.setWordSrs(data.srsStats)
      }
      setItem(data)
      if (data.done) {
        setCells([])
      } else {
        setCells(new Array(Math.max(0, data.letters || 0)).fill(''))
      }
    } catch (e) {
      if (gen !== reqGenRef.current || ac.signal.aborted || (e && e.name === 'AbortError')) return
      setError(e.message || '出题失败')
    } finally {
      if (gen === reqGenRef.current) {
        abortRef.current = null
        setBusy(false)
      }
    }
  }, [cancelSpeech])

  useEffect(() => {
    const req = wordModeRequest
    if (req && req.tick && req.tick !== lastConsumedWordReqTick) {
      lastConsumedWordReqTick = req.tick
      cachedWord.bankRev = effectiveBankRev
      const nextMode = req.mode || 'review'
      setMode(nextMode)
      modeRef.current = nextMode
      load(nextMode)
      return
    }
    if (effectiveBankRev !== cachedWord.bankRev) {
      cachedWord.bankRev = effectiveBankRev
      setItem(null)
      setRes(null)
      load(modeRef.current)
      return
    }
    if (!cachedWord.item) load(modeRef.current)
  }, [wordModeRequest, effectiveBankRev, load])

  const rate = useCallback(
    async (rating) => {
      if (!item || item.done || !res || !res.correct || !res.srs || !res.srs.canRate || busy || rateBusy) return
      if (res.srs.rating === rating) return
      const gen = reqGenRef.current
      const targetId = item.id
      setRateBusy(true)
      setError('')
      try {
        const r = await api('/word/rate', {
          method: 'POST',
          body: JSON.stringify({ id: targetId, rating }),
        })
        if (gen !== reqGenRef.current) return
        if (r && r.srs) {
          setRes((prev) => (prev ? { ...prev, srs: r.srs } : prev))
        }
        if (r && r.srsStats) setSrsStats(r.srsStats)
        if (r && r.summary) store.setStats(r.summary)
        else if (r && r.srsStats) store.setWordSrs(r.srsStats)
      } catch (e) {
        if (gen !== reqGenRef.current) return
        setError(e.message || '调整评分失败')
      } finally {
        if (gen === reqGenRef.current) setRateBusy(false)
      }
    },
    [item, res, busy, rateBusy],
  )

  const retry = useCallback(() => {
    if (!item || busy) return
    cancelSpeech()
    setRes(null)
    setError('')
    setRevealed(false)
    setCells(new Array(Math.max(0, item.letters || 0)).fill(''))
  }, [item, busy, cancelSpeech])

  const activeItemId = item && !item.done ? item.id : ''
  const disclosed = res && (res.correct || revealed) ? res : null
  const listenTarget = wordListenTarget(activeItemId, disclosed, ttsWordContent)
  const answered = Boolean(res)
  const cellCount = cells.length

  useIsoLayoutEffect(() => {
    if (!open || !activeItemId || answered || busy || cellCount <= 0) return undefined
    const ae = typeof document !== 'undefined' ? document.activeElement : null
    if (
      ae &&
      ae !== document.body &&
      ae !== document.documentElement &&
      (!ae.closest || !ae.closest('.eg-panel'))
    ) {
      return undefined
    }
    let cancelled = false
    let raf = 0
    if (!focusWordInput(refs.current, cellsRef.current) && typeof requestAnimationFrame === 'function') {
      raf = requestAnimationFrame(() => {
        raf = 0
        if (!cancelled) focusWordInput(refs.current, cellsRef.current)
      })
    }
    return () => {
      cancelled = true
      if (raf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(raf)
    }
  }, [open, activeItemId, answered, busy, cellCount])

  // 只对真正的新题触发听写，缓存恢复或重新评分都不补播。
  useEffect(() => {
    if (!open || !ttsEnabled || ttsAutoWord !== 'before') return
    if (!activeItemId || answered || busy || abortRef.current) return
    if (lastAutoBeforeIdRef.current === activeItemId) return
    lastAutoBeforeIdRef.current = activeItemId
    playTts({ ...wordListenTarget(activeItemId, null, ttsWordContent), toggle: false })
  }, [open, ttsEnabled, ttsAutoWord, ttsWordContent, activeItemId, answered, busy])

  useEffect(() => {
    if (!open || !ttsEnabled || !activeItemId || busy) return undefined
    const onSpeakShortcut = (e) => {
      if (e.isComposing || e.keyCode === 229 || e.ctrlKey || e.metaKey || !e.altKey) return
      if (e.code !== 'KeyS' || e.repeat || abortRef.current) return
      e.preventDefault()
      playTts(wordListenTarget(activeItemId, disclosed, ttsWordContent))
    }
    window.addEventListener('keydown', onSpeakShortcut)
    return () => window.removeEventListener('keydown', onSpeakShortcut)
  }, [open, ttsEnabled, activeItemId, busy, disclosed, ttsWordContent])

  // After answering: on correct spelling, Enter advances and 1/2/3 adjust FSRS rating;
  // on miss/reveal, Enter triggers "再试一次" so learners can immediately re-spell.
  useEffect(() => {
    if (!open || !res) return undefined
    const onKeyDown = (e) => {
      if (e.isComposing || e.keyCode === 229 || e.ctrlKey || e.metaKey || e.altKey || busy || rateBusy) return
      const el = e.target
      if (e.key === 'Enter') {
        if (isEditableElement(el) || (el && el.closest && el.closest('button, a'))) return
        e.preventDefault()
        if (res.correct) load()
        else retry()
        return
      }
      if (res.correct && res.srs && res.srs.canRate && (e.key === '1' || e.key === '2' || e.key === '3')) {
        if (isEditableElement(el)) return
        e.preventDefault()
        rate(e.key === '1' ? 2 : e.key === '2' ? 3 : 4)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, res, busy, rateBusy, load, rate, retry])

  const switchMode = useCallback(
    (nextMode) => {
      if (busy || nextMode === modeRef.current) return
      setMode(nextMode)
      modeRef.current = nextMode
      load(nextMode)
    },
    [busy, load],
  )

  const submit = useCallback(async () => {
    if (!item || item.done || busy || rateBusy || res) return
    if (cells.some((c) => !c)) return
    const gen = reqGenRef.current
    cancelSpeech()
    const round = speechRound.current
    setBusy(true)
    setRateBusy(false)
    setError('')
    setRevealed(false)
    try {
      const r = await api('/word/check', {
        method: 'POST',
        body: JSON.stringify({
          id: item.id,
          answer: cells.join(''),
          revealed: revealedEverRef.current,
        }),
      })
      if (gen !== reqGenRef.current) return
      setRes(r)
      if (r.correct && store.open && round === speechRound.current) {
        store.celebrate()
        speakAnswer(item.id, r, false, round)
      }
      if (r.srsStats) setSrsStats(r.srsStats)
      if (r.summary) store.setStats(r.summary)
      else if (r.srsStats) store.setWordSrs(r.srsStats)
    } catch (e) {
      if (gen !== reqGenRef.current) return
      setError(e.message || '判分失败')
    } finally {
      if (gen === reqGenRef.current) setBusy(false)
    }
  }, [item, cells, busy, rateBusy, res, cancelSpeech, speakAnswer])

  const markMastered = useCallback(async () => {
    if (!item || item.done || busy || rateBusy) return
    cancelSpeech()
    const gen = ++reqGenRef.current
    setBusy(true)
    setRateBusy(false)
    setError('')
    try {
      const r = await api('/word/master', {
        method: 'POST',
        body: JSON.stringify({ id: item.id, word: (res && res.reference) || '' }),
      })
      if (gen !== reqGenRef.current) return
      if (r.srsStats) setSrsStats(r.srsStats)
      if (r.summary) store.setStats(r.summary)
      else if (r.srsStats) store.setWordSrs(r.srsStats)
      setBusy(false)
      load(modeRef.current)
    } catch (e) {
      if (gen !== reqGenRef.current) return
      setError(e.message || '操作失败')
      setBusy(false)
    }
  }, [item, res, busy, rateBusy, load, cancelSpeech])

  const revealAnswer = useCallback(async () => {
    if (!item || item.done || busy || rateBusy || res) return
    const gen = reqGenRef.current
    cancelSpeech()
    const round = speechRound.current
    setBusy(true)
    setRateBusy(false)
    setError('')
    try {
      const r = await api('/word/check', {
        method: 'POST',
        body: JSON.stringify({
          id: item.id,
          answer: '',
          revealed: true,
          giveUp: true,
        }),
      })
      if (gen !== reqGenRef.current) return
      revealedEverRef.current = true
      setRevealed(true)
      setCells(new Array(Math.max(0, item.letters || 0)).fill(''))
      setRes(r)
      speakAnswer(item.id, r, true, round)
      if (r.srsStats) setSrsStats(r.srsStats)
      if (r.summary) store.setStats(r.summary)
      else if (r.srsStats) store.setWordSrs(r.srsStats)
    } catch (e) {
      if (gen !== reqGenRef.current) return
      setError(e.message || '查看答案失败')
    } finally {
      if (gen === reqGenRef.current) setBusy(false)
    }
  }, [item, busy, rateBusy, res, cancelSpeech, speakAnswer])

  const toggleReveal = useCallback(() => {
    if (revealed) cancelSpeech()
    else if (!revealedEverRef.current) {
      revealedEverRef.current = true
      speakAnswer(item.id, res, true, speechRound.current)
    }
    setRevealed(!revealed)
  }, [revealed, item, res, cancelSpeech, speakAnswer])

  const setCell = (i, v) => {
    const ch = String(v || '').replace(/[^a-zA-Z]/g, '').slice(-1)
    setCells((prev) => {
      const next = prev.slice()
      next[i] = ch
      return next
    })
    if (ch) popElement(refs.current[i], 'is-pop', 180)
    if (ch && i < cells.length - 1) {
      setTimeout(() => {
        try {
          if (refs.current[i + 1]) refs.current[i + 1].focus()
        } catch {
          /* ignore */
        }
      }, 0)
    }
  }

  const onKey = (i, e) => {
    if (e.key === 'Backspace' && !cells[i] && i > 0) {
      e.preventDefault()
      setCells((prev) => {
        const next = prev.slice()
        next[i - 1] = ''
        return next
      })
      try {
        if (refs.current[i - 1]) refs.current[i - 1].focus()
      } catch {
        /* ignore */
      }
    } else if (e.key === 'ArrowLeft' && i > 0) {
      try {
        if (refs.current[i - 1]) refs.current[i - 1].focus()
      } catch {
        /* ignore */
      }
    } else if (e.key === 'ArrowRight' && i < cells.length - 1) {
      try {
        if (refs.current[i + 1]) refs.current[i + 1].focus()
      } catch {
        /* ignore */
      }
    } else if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }

  const cyclePhoneticMode = useCallback(() => {
    const next = PHONETIC_NEXT[phoneticMode] || 'both'
    store.setSettings({ phoneticMode: next })
    api('/settings', {
      method: 'POST',
      body: JSON.stringify({ phoneticMode: next }),
    }).catch(() => {})
  }, [phoneticMode])

  const liveStats = statsWordSrs || srsStats || null
  const dueCount = liveStats ? Number(liveStats.due) || 0 : 0
  const learningCount = liveStats ? Number(liveStats.learning) || 0 : 0
  const masteredCount = liveStats ? Number(liveStats.mastered) || 0 : 0
  const bankLabel = shortBankName((item && item.bankName) || statsWordBankName || '')

  return {
    item,
    cells,
    res,
    revealed,
    busy,
    rateBusy,
    error,
    mode,
    refs,
    liveStats,
    firstLetterHint,
    listenTarget,
    listenSentence: ttsWordContent === 'sentence' && (!disclosed || Boolean(disclosed.example?.trim())),
    phoneticMode,
    dueCount,
    learningCount,
    masteredCount,
    bankLabel,
    load,
    rate,
    cyclePhoneticMode,
    switchMode,
    submit,
    revealAnswer,
    markMastered,
    retry,
    toggleReveal,
    setCell,
    onKey,
  }
}
