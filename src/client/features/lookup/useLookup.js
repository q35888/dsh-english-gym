import { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '#client/core/api.js'
import { getTtsState, stopTts } from '#client/core/tts.js'
import {
  extractSelectionLookup,
  extractWordAtPoint,
  isAltClickBlocked,
  isEditableElement,
} from './lookupText.js'

const MAX_LOCAL_CACHE = 150
const MAX_CONTEXT_CACHE = 120

function setLru(map, key, value, max) {
  if (map.has(key)) map.delete(key)
  map.set(key, value)
  while (map.size > max) {
    const oldest = map.keys().next().value
    map.delete(oldest)
  }
}

function normalizeCacheText(text) {
  return String(text || '').trim().toLowerCase()
}

function rectSnapshot(rect) {
  if (!rect) return null
  return {
    left: rect.left,
    top: rect.top,
    right: rect.right,
    bottom: rect.bottom,
    width: rect.width,
    height: rect.height,
  }
}

/**
 * English Gym 浮窗内全局查词控制器：
 * - 仅在浮窗 `.eg-body` 内生效，不干扰主对话区；
 * - 支持划词弹出与 Alt/Option+单击直查，并承接今日文章标黄重点词点击；
 * - 本地词库秒查 + 内存 LRU 缓存，未命中/短语自动切独立学习模型结合原句解析，本地命中支持按需语境补充。
 */
export function useLookup({ open, mounted, tab, bankRev, panelRef, bodyRef, bankId = '' }) {
  const [lookup, setLookup] = useState(null)
  const lookupRef = useRef(null)
  const seqRef = useRef(0)
  const localAbortRef = useRef(null)
  const ctxAbortRef = useRef(null)
  const localCacheRef = useRef(new Map())
  const ctxCacheRef = useRef(new Map())

  useEffect(() => {
    lookupRef.current = lookup
  }, [lookup])

  const abortPending = useCallback(() => {
    if (localAbortRef.current) {
      localAbortRef.current.abort()
      localAbortRef.current = null
    }
    if (ctxAbortRef.current) {
      ctxAbortRef.current.abort()
      ctxAbortRef.current = null
    }
  }, [])

  const closeLookup = useCallback(
    ({ stopAudio = false } = {}) => {
      seqRef.current += 1
      abortPending()
      setLookup(null)
      if (stopAudio) {
        const snap = getTtsState()
        if (snap && snap.activeKey && String(snap.activeKey).startsWith('lookup-')) {
          stopTts()
        }
      }
    },
    [abortPending],
  )

  // 关闭面板、切换标签或切换词库时自动收起浮层并中止在途请求
  useEffect(() => {
    if (!open || !mounted) {
      closeLookup({ stopAudio: false })
    }
  }, [open, mounted, closeLookup])

  useEffect(() => {
    closeLookup({ stopAudio: false })
  }, [tab, bankRev, closeLookup])

  useEffect(() => {
    return () => {
      abortPending()
    }
  }, [abortPending])

  const requestContext = useCallback(
    async ({ id, text, context, kind, bankId: activeBank, force = false }) => {
      if (!text) return
      if (ctxAbortRef.current) {
        ctxAbortRef.current.abort()
        ctxAbortRef.current = null
      }
      const cacheKey = `${normalizeCacheText(text)}\0${normalizeCacheText(context)}\0${activeBank || ''}`
      if (!force && ctxCacheRef.current.has(cacheKey)) {
        const cached = ctxCacheRef.current.get(cacheKey)
        setLookup((prev) => {
          if (!prev || prev.id !== id) return prev
          return {
            ...prev,
            aiLoading: false,
            aiError: '',
            aiData: cached,
            showContextDetail: true,
          }
        })
        return
      }

      const controller = typeof AbortController === 'function' ? new AbortController() : null
      ctxAbortRef.current = controller

      setLookup((prev) => {
        if (!prev || prev.id !== id) return prev
        return {
          ...prev,
          aiLoading: true,
          aiError: '',
          showContextDetail: true,
        }
      })

      try {
        const data = await api('/lookup/context', {
          method: 'POST',
          body: JSON.stringify({ text, context, bankId: activeBank || '' }),
          signal: controller ? controller.signal : undefined,
        })
        if (seqRef.current !== id) return
        setLru(ctxCacheRef.current, cacheKey, data, MAX_CONTEXT_CACHE)
        setLookup((prev) => {
          if (!prev || prev.id !== id) return prev
          return {
            ...prev,
            kind: data.kind || prev.kind || kind,
            aiLoading: false,
            aiError: '',
            aiData: data,
            showContextDetail: true,
          }
        })
      } catch (err) {
        if (controller && controller.signal.aborted) return
        if (err && err.name === 'AbortError') return
        if (seqRef.current !== id) return
        setLookup((prev) => {
          if (!prev || prev.id !== id) return prev
          return {
            ...prev,
            aiLoading: false,
            aiError: (err && err.message) || '语境解析失败',
            showContextDetail: true,
          }
        })
      } finally {
        if (ctxAbortRef.current === controller) ctxAbortRef.current = null
      }
    },
    [],
  )

  const runLocalLookup = useCallback(
    async ({ id, text, context, kind, bankId: activeBank }) => {
      const localKey = `${normalizeCacheText(text)}\0${activeBank || ''}`
      const applyLocal = (data) => {
        setLookup((prev) => {
          if (!prev || prev.id !== id) return prev
          return {
            ...prev,
            kind: data.kind || prev.kind || kind,
            local: data,
            loadingLocal: false,
            localError: '',
          }
        })
        // 本地词库未命中且需要模型兜底（生词/短语）时，自动拉取语境释义
        if (data && !data.found && data.needsContext) {
          requestContext({ id, text, context, kind: data.kind || kind, bankId: activeBank })
        }
      }

      if (localCacheRef.current.has(localKey)) {
        applyLocal(localCacheRef.current.get(localKey))
        return
      }

      if (localAbortRef.current) localAbortRef.current.abort()
      const controller = typeof AbortController === 'function' ? new AbortController() : null
      localAbortRef.current = controller

      try {
        const data = await api('/lookup', {
          method: 'POST',
          body: JSON.stringify({ text, bankId: activeBank || '' }),
          signal: controller ? controller.signal : undefined,
        })
        if (seqRef.current !== id) return
        setLru(localCacheRef.current, localKey, data, MAX_LOCAL_CACHE)
        applyLocal(data)
      } catch (err) {
        if (controller && controller.signal.aborted) return
        if (err && err.name === 'AbortError') return
        if (seqRef.current !== id) return
        setLookup((prev) => {
          if (!prev || prev.id !== id) return prev
          return {
            ...prev,
            loadingLocal: false,
            localError: (err && err.message) || '查词请求失败',
          }
        })
      } finally {
        if (localAbortRef.current === controller) localAbortRef.current = null
      }
    },
    [requestContext],
  )

  const openLookup = useCallback(
    ({ text, context = '', anchorRect = null, trigger = 'selection', highlightItem = null, bankId: overrideBank = '' }) => {
      const cleaned = String(text || '').trim()
      if (!cleaned) return
      const rect = rectSnapshot(anchorRect)
      if (!rect) return

      // 停掉上一条查词卡的朗读，避免切词后还在播上一个词
      const snap = getTtsState()
      if (snap && snap.activeKey && String(snap.activeKey).startsWith('lookup-')) {
        stopTts()
      }

      const id = seqRef.current + 1
      seqRef.current = id
      abortPending()

      const activeBank = overrideBank || bankId || ''
      const initialKind = /\s/.test(cleaned) ? 'phrase' : 'word'
      setLookup({
        id,
        text: cleaned,
        kind: initialKind,
        context: String(context || '').trim(),
        anchorRect: rect,
        trigger,
        highlightItem: highlightItem || null,
        local: null,
        loadingLocal: true,
        localError: '',
        aiLoading: false,
        aiData: null,
        aiError: '',
        showContextDetail: false,
      })

      runLocalLookup({ id, text: cleaned, context: String(context || '').trim(), kind: initialKind, bankId: activeBank })
    },
    [abortPending, bankId, runLocalLookup],
  )

  const explainInContext = useCallback(
    ({ force = false } = {}) => {
      const cur = lookupRef.current
      if (!cur) return
      requestContext({
        id: cur.id,
        text: cur.text,
        context: cur.context,
        kind: cur.kind,
        bankId: bankId || '',
        force,
      })
    },
    [bankId, requestContext],
  )

  const retryLookup = useCallback(() => {
    const cur = lookupRef.current
    if (!cur) return
    if (cur.localError || (!cur.local && !cur.loadingLocal)) {
      const id = seqRef.current + 1
      seqRef.current = id
      setLookup((prev) => (prev ? { ...prev, id, loadingLocal: true, localError: '', aiError: '', aiData: null } : prev))
      runLocalLookup({
        id,
        text: cur.text,
        context: cur.context,
        kind: cur.kind,
        bankId: bankId || '',
      })
      return
    }
    explainInContext({ force: true })
  }, [bankId, explainInContext, runLocalLookup])

  // 绑定浮窗内划词、Alt/Option+单击、Esc 优先关查词卡以及滚动/缩放重定位
  useEffect(() => {
    if (!open || !mounted || typeof window === 'undefined' || typeof document === 'undefined') return undefined
    const panelEl = panelRef && panelRef.current
    const bodyEl = bodyRef && bodyRef.current
    if (!panelEl || !bodyEl) return undefined

    const onMouseUp = (e) => {
      if (e.button !== 0) return
      const targetEl = e.target && e.target.nodeType === 1 ? e.target : e.target && e.target.parentElement
      if (targetEl && isEditableElement(targetEl)) return
      if (targetEl && typeof targetEl.closest === 'function' && targetEl.closest('.eg-lpop')) return

      const sel = window.getSelection ? window.getSelection() : null
      const picked = extractSelectionLookup(sel, bodyEl)
      if (picked) {
        // 同一词重复划选同一位置时不抖动重开
        const cur = lookupRef.current
        if (
          cur &&
          cur.trigger === 'selection' &&
          cur.text.toLowerCase() === picked.text.toLowerCase() &&
          Math.abs(cur.anchorRect.left - picked.rect.left) < 2 &&
          Math.abs(cur.anchorRect.top - picked.rect.top) < 2
        ) {
          return
        }
        openLookup({
          text: picked.text,
          context: picked.sentence,
          anchorRect: picked.rect,
          trigger: 'selection',
        })
        return
      }

      // 空白单击收起当前查词卡（点文章标黄重点词时交给它的 onClick 切词）
      if (lookupRef.current && !(targetEl && typeof targetEl.closest === 'function' && targetEl.closest('.eg-rword'))) {
        closeLookup({ stopAudio: true })
      }
    }

    const onClickCapture = (e) => {
      if (e.button !== 0) return
      if (!e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return
      if (isAltClickBlocked(e.target, bodyEl)) return

      const sel = window.getSelection ? window.getSelection() : null
      const fromSel = extractSelectionLookup(sel, bodyEl)
      const picked = fromSel || extractWordAtPoint(document, e.clientX, e.clientY, bodyEl)
      if (!picked) return

      e.preventDefault()
      e.stopPropagation()
      try {
        if (sel && !sel.isCollapsed && typeof sel.removeAllRanges === 'function') sel.removeAllRanges()
      } catch {
        /* ignore */
      }
      openLookup({
        text: picked.text,
        context: picked.sentence,
        anchorRect: picked.rect,
        trigger: 'alt-click',
      })
    }

    const onKeyDownCapture = (e) => {
      if (!lookupRef.current) return
      if (e.key !== 'Escape' || e.isComposing || e.keyCode === 229) return
      // 仅收起查词卡，阻止冒泡关闭整个 English Gym 浮窗
      e.preventDefault()
      e.stopPropagation()
      closeLookup({ stopAudio: true })
    }

    const onBodyScroll = () => {
      const cur = lookupRef.current
      if (!cur) return
      const br = bodyEl.getBoundingClientRect()
      const ar = cur.anchorRect
      if (ar.bottom < br.top + 4 || ar.top > br.bottom - 4) {
        closeLookup({ stopAudio: false })
        return
      }
      setLookup((prev) => (prev ? { ...prev, layoutTick: (prev.layoutTick || 0) + 1 } : prev))
    }

    bodyEl.addEventListener('mouseup', onMouseUp)
    bodyEl.addEventListener('click', onClickCapture, true)
    window.addEventListener('keydown', onKeyDownCapture, true)
    bodyEl.addEventListener('scroll', onBodyScroll, { passive: true })

    let ro = null
    if (typeof ResizeObserver === 'function') {
      ro = new ResizeObserver(() => {
        if (lookupRef.current) closeLookup({ stopAudio: false })
      })
      ro.observe(panelEl)
    }

    return () => {
      bodyEl.removeEventListener('mouseup', onMouseUp)
      bodyEl.removeEventListener('click', onClickCapture, true)
      window.removeEventListener('keydown', onKeyDownCapture, true)
      bodyEl.removeEventListener('scroll', onBodyScroll)
      if (ro) ro.disconnect()
    }
  }, [open, mounted, panelRef, bodyRef, openLookup, closeLookup])

  return {
    lookup,
    openLookup,
    closeLookup,
    explainInContext,
    retryLookup,
  }
}
