import { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '#client/core/api.js'
import { store } from '#client/core/store.js'
import { stopTts } from '#client/core/tts.js'

export function usePhraseChunk({ open, active }) {
  const [drill, setDrill] = useState({ card: null, result: null, selected: '' })
  const { card, result, selected } = drill
  const [category, setCategoryState] = useState('all')
  const [busy, setBusy] = useState(false)
  const [masterBusy, setMasterBusy] = useState(false)
  const [error, setError] = useState('')

  const startedRef = useRef(false)
  const genRef = useRef(0)
  const categoryRef = useRef(category)
  categoryRef.current = category

  const loadNext = useCallback(async ({ excludeChunkKey = '', nextCategory } = {}) => {
    stopTts()
    const targetCategory = nextCategory !== undefined ? nextCategory : categoryRef.current
    const gen = ++genRef.current
    setBusy(true)
    setError('')
    try {
      const data = await api('/phrase/chunk/next', {
        method: 'POST',
        body: JSON.stringify({
          category: targetCategory,
          ...(excludeChunkKey ? { excludeChunkKey } : {}),
        }),
      })
      if (gen !== genRef.current) return
      setDrill({ card: data, result: null, selected: '' })
    } catch (e) {
      if (gen !== genRef.current) return
      setError((e && e.message) || '加载语块失败')
    } finally {
      if (gen === genRef.current) setBusy(false)
    }
  }, [])

  useEffect(() => {
    if (open && active && !card && !startedRef.current) {
      startedRef.current = true
      loadNext()
    }
  }, [open, active, card, loadNext])

  const chooseOption = useCallback(
    async (option) => {
      if (!card || !card.id || card.done || busy || result) return
      if (!String(option || '').trim()) return
      const gen = ++genRef.current
      setBusy(true)
      setError('')
      setDrill((prev) => (prev.card && prev.card.id === card.id ? { ...prev, selected: option } : prev))
      try {
        const res = await api('/phrase/chunk/check', {
          method: 'POST',
          body: JSON.stringify({
            id: card.id,
            answer: option,
            inputMode: 'choice',
          }),
        })
        if (gen !== genRef.current) return
        setDrill((prev) => (prev.card && prev.card.id === card.id ? { ...prev, result: res } : prev))
        if (res.ok) store.celebrate()
        if (res.summary) store.setStats(res.summary)
      } catch (e) {
        if (gen !== genRef.current) return
        setError((e && e.message) || '判定失败')
        if (e && e.status === 409) {
          startedRef.current = true
          setDrill({ card: null, result: null, selected: '' })
        } else {
          setDrill((prev) => (prev.card && prev.card.id === card.id ? { ...prev, selected: '' } : prev))
        }
      } finally {
        if (gen === genRef.current) setBusy(false)
      }
    },
    [card, busy, result],
  )

  const next = useCallback(() => {
    if (busy) return
    const excludeChunkKey = card && card.chunkKey ? card.chunkKey : ''
    startedRef.current = true
    loadNext({ excludeChunkKey })
  }, [busy, card, loadNext])

  const setCategory = useCallback(
    (nextCat) => {
      const normalized = typeof nextCat === 'string' && nextCat ? nextCat : 'all'
      if (normalized === categoryRef.current && card) return
      categoryRef.current = normalized
      setCategoryState(normalized)
      startedRef.current = true
      loadNext({ nextCategory: normalized })
    },
    [card, loadNext],
  )

  const toggleMaster = useCallback(async () => {
    if (!result || !result.chunk || !result.chunk.key || busy || masterBusy) return
    const targetKey = result.chunk.key
    const nextMastered = !result.mastered
    const gen = genRef.current
    setMasterBusy(true)
    try {
      const res = await api('/phrase/chunk/master', {
        method: 'POST',
        body: JSON.stringify({ key: targetKey, mastered: nextMastered }),
      })
      if (gen !== genRef.current) return
      const mastered = Boolean(res && res.mastered)
      const fallbackText = mastered ? '已掌握' : '1 天后复习'
      const nextReviewText = (res && res.nextReviewText) || fallbackText
      setDrill((prev) => {
        if (!prev.result || !prev.result.chunk || prev.result.chunk.key !== targetKey) return prev
        return {
          ...prev,
          result: {
            ...prev.result,
            mastered,
            nextReviewText,
          },
        }
      })
    } catch (e) {
      if (gen !== genRef.current) return
      setError((e && e.message) || '更新语块状态失败')
    } finally {
      if (gen === genRef.current) setMasterBusy(false)
    }
  }, [result, busy, masterBusy])

  const reset = useCallback(() => {
    genRef.current += 1
    setDrill({ card: null, result: null, selected: '' })
    setBusy(false)
    setMasterBusy(false)
    setError('')
    startedRef.current = false
  }, [])

  return {
    card,
    result,
    category,
    selected,
    busy,
    masterBusy,
    error,
    chooseOption,
    next,
    setCategory,
    toggleMaster,
    reset,
    reload: loadNext,
  }
}
