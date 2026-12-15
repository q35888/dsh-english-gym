import { useCallback, useEffect, useRef, useState } from 'react'
import {
  FSRS_RETENTIONS,
  LIVE_COACH_MODES,
  PHONETIC_MODES,
  REASONING_EFFORTS,
  REPORT_LEVELS,
  TTS_ACCENTS,
  TTS_AUTO_MODES,
  TTS_RATES,
} from '#shared/constants.js'
import { api } from '#client/core/api.js'
import { shallowEqual, store, useSharedSelector } from '#client/core/store.js'
import { useSettingsWordBanks } from './useSettingsWordBanks.js'

let cachedSettings = null

function mergeOptionMeta(serverList, metaList) {
  const source = Array.isArray(serverList) && serverList.length ? serverList : metaList
  return source.map((item) => {
    const fb = metaList.find((m) => m.id === item.id)
    return item.detail || !fb ? item : { ...item, detail: fb.detail }
  })
}

export function useSettings({ onTopicChange, onPhraseConfigChange, onReportConfigChange, onWordBankChange }) {
  const { sharedSettings, weekly } = useSharedSelector(
    (s) => ({
      sharedSettings: s.settings,
      weekly: s.weekly,
    }),
    shallowEqual,
  )
  const [data, setData] = useState(() => cachedSettings)
  const [weeklyBusy, setWeeklyBusy] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(() => !cachedSettings)
  const queueRef = useRef(Promise.resolve())
  const seqRef = useRef(0)
  const mountedRef = useRef(true)
  const lastConfirmedRef = useRef(cachedSettings)
  const customTopicsRef = useRef(
    (cachedSettings && cachedSettings.settings && cachedSettings.settings.customTopics) || [],
  )

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  const {
    getBankSeq,
    syncBanks,
    banks,
    activeBankId,
    builtinBanks,
    customBanks,
    activeBankObj,
    bankNotice,
    setBankNotice,
    chooseBank,
    removeBank,
    handleBankImported,
  } = useSettingsWordBanks({ setError, onWordBankChange })

  const load = useCallback(async () => {
    if (!cachedSettings) setLoading(true)
    const loadSeq = seqRef.current
    const loadBankSeq = getBankSeq()
    try {
      const [settingsRes, banksRes, weeklyRes] = await Promise.all([
        api('/settings'),
        api('/wordbanks').catch(() => null),
        api('/weekly/status').catch(() => null),
      ])
      if (!mountedRef.current) return
      if (seqRef.current === loadSeq) {
        cachedSettings = settingsRes
        lastConfirmedRef.current = settingsRes
        customTopicsRef.current = (settingsRes && settingsRes.settings && settingsRes.settings.customTopics) || []
        setData(settingsRes)
        store.setSettings(settingsRes.settings)
      }
      syncBanks(banksRes, loadBankSeq)
      if (weeklyRes && typeof weeklyRes === 'object') {
        store.setWeekly(weeklyRes)
      }
      if (seqRef.current === loadSeq) setError('')
    } catch (e) {
      if (mountedRef.current && seqRef.current === loadSeq) {
        setError(e.message || '设置加载失败')
      }
    } finally {
      if (mountedRef.current) setLoading(false)
    }
  }, [getBankSeq, syncBanks])

  useEffect(() => {
    load()
  }, [load])

  const save = useCallback(
    (patchOrBuilder, changeScope, optimisticOverride) => {
      const seq = ++seqRef.current
      setError('')

      const optimisticPatch =
        optimisticOverride !== undefined
          ? optimisticOverride
          : typeof patchOrBuilder === 'function'
            ? null
            : patchOrBuilder

      // Optimistically apply scalar and customTopics removals immediately so controls never flash disabled.
      const scalarPatch = {}
      for (const key of [
        'confetti',
        'sessionLink',
        'bankLink',
        'bankRetries',
        'reportLevel',
        'topicId',
        'fsrsRetention',
        'reasoningEffort',
        'phoneticMode',
        'liveCoach',
        'liveCoachMode',
        'wordFirstLetterHint',
        'wordAutoExpandMorpheme',
        'wordLearningMode',
        'ttsEnabled',
        'ttsAccent',
        'ttsRate',
        'ttsAutoWord',
        'ttsWordContent',
        'ttsOnCorrect',
      ]) {
        if (optimisticPatch && optimisticPatch[key] !== undefined) scalarPatch[key] = optimisticPatch[key]
      }
      const hasOptimisticTopics = Boolean(optimisticPatch && Array.isArray(optimisticPatch.customTopics))
      if (Object.keys(scalarPatch).length || hasOptimisticTopics) {
        const storePatch = { ...scalarPatch }
        if (hasOptimisticTopics) {
          storePatch.customTopics = optimisticPatch.customTopics
          const keepIds = new Set(optimisticPatch.customTopics.map((item) => item.id).filter(Boolean))
          const curDirections = (lastConfirmedRef.current && lastConfirmedRef.current.directions) || []
          const remaining = curDirections.filter((item) => item.builtin !== false || keepIds.has(item.id))
          const curTopicId =
            scalarPatch.topicId ||
            (lastConfirmedRef.current && lastConfirmedRef.current.settings && lastConfirmedRef.current.settings.topicId) ||
            'ai'
          if (remaining.length && !remaining.some((item) => item.id === curTopicId)) {
            storePatch.topicId = 'ai'
          }
        }
        if (Object.keys(storePatch).length) store.setSettings(storePatch)
        setData((prev) => {
          if (!prev || !prev.settings) return prev
          const nextSettings = { ...prev.settings, ...scalarPatch }
          let nextDirections = prev.directions
          if (hasOptimisticTopics) {
            nextSettings.customTopics = optimisticPatch.customTopics
            const keepIds = new Set(optimisticPatch.customTopics.map((item) => item.id).filter(Boolean))
            if (Array.isArray(prev.directions)) {
              nextDirections = prev.directions.filter((item) => item.builtin !== false || keepIds.has(item.id))
            }
            if (nextDirections && !nextDirections.some((item) => item.id === nextSettings.topicId)) {
              nextSettings.topicId = 'ai'
            }
          }
          const next = { ...prev, settings: nextSettings, directions: nextDirections }
          cachedSettings = next
          return next
        })
      }

      const task = queueRef.current.then(async () => {
        try {
          const baseSettings = (lastConfirmedRef.current && lastConfirmedRef.current.settings) || null
          const patch = typeof patchOrBuilder === 'function' ? patchOrBuilder(baseSettings) : patchOrBuilder
          const result = await api('/settings', {
            method: 'POST',
            body: JSON.stringify(patch),
          })
          lastConfirmedRef.current = result
          customTopicsRef.current = (result && result.settings && result.settings.customTopics) || []
          if (seq === seqRef.current) {
            cachedSettings = result
            setData(result)
            store.setSettings(result.settings)
          }
          if (patch?.wordLearningMode && baseSettings?.wordLearningMode !== patch.wordLearningMode) store.notifyWordBankChanged()
          if (changeScope === true || changeScope === 'topic') {
            if (typeof onTopicChange === 'function') onTopicChange()
          } else if (changeScope === 'phrase') {
            if (typeof onPhraseConfigChange === 'function') onPhraseConfigChange()
          } else if (changeScope === 'report') {
            if (typeof onReportConfigChange === 'function') onReportConfigChange()
          }
          return true
        } catch (e) {
          if (lastConfirmedRef.current && lastConfirmedRef.current.settings) {
            customTopicsRef.current = lastConfirmedRef.current.settings.customTopics || []
          }
          if (seq === seqRef.current && lastConfirmedRef.current) {
            cachedSettings = lastConfirmedRef.current
            setData(lastConfirmedRef.current)
            store.setSettings(lastConfirmedRef.current.settings)
          }
          setError(e.message || '设置保存失败')
          return false
        }
      })
      queueRef.current = task.catch(() => false)
      return task
    },
    [onTopicChange, onPhraseConfigChange, onReportConfigChange],
  )

  // 顶栏静音直接更新共享状态，不能继续展示旧的设置页快照。
  const settings = data ? { ...data.settings, ttsEnabled: sharedSettings.ttsEnabled } : sharedSettings
  const directions = data ? data.directions : []
  const levels = mergeOptionMeta(data && data.levels, REPORT_LEVELS)
  const retentions = mergeOptionMeta(data && data.retentions, FSRS_RETENTIONS)
  const reasoningEfforts = mergeOptionMeta(data && data.reasoningEfforts, REASONING_EFFORTS)
  const phoneticModes = mergeOptionMeta(data && data.phoneticModes, PHONETIC_MODES)
  const liveCoachModes = mergeOptionMeta(data && data.liveCoachModes, LIVE_COACH_MODES)
  const ttsAccents = mergeOptionMeta(data && data.ttsAccents, TTS_ACCENTS)
  const ttsRates = mergeOptionMeta(data && data.ttsRates, TTS_RATES)
  const ttsAutoModes = mergeOptionMeta(data && data.ttsAutoModes, TTS_AUTO_MODES)
  const customTopics = settings.customTopics || []
  const activeId = settings.topicId
  const activeLevel = settings.reportLevel || 'B1'
  const activeRetention = Number.isFinite(Number(settings.fsrsRetention)) ? Number(settings.fsrsRetention) : 0.9
  const activeReasoningEffort = settings.reasoningEffort || 'off'
  const activePhoneticMode = (sharedSettings && sharedSettings.phoneticMode) || settings.phoneticMode || 'ipa'
  const activeLiveCoachMode = (sharedSettings && sharedSettings.liveCoachMode) || settings.liveCoachMode || 'both'
  const activeTtsAccent = (sharedSettings && sharedSettings.ttsAccent) || settings.ttsAccent || 'us'
  const activeTtsRate = (sharedSettings && sharedSettings.ttsRate) || settings.ttsRate || 'normal'
  const activeTtsAutoWord = (sharedSettings && sharedSettings.ttsAutoWord) || settings.ttsAutoWord || 'after'

  const chooseDirection = (id) => {
    if (id === activeId) return
    save({ topicId: id }, true)
  }

  const chooseReportLevel = (id) => {
    if (id === activeLevel) return
    save({ reportLevel: id }, 'report')
  }

  const chooseRetention = (value) => {
    if (value === activeRetention) return
    save({ fsrsRetention: value }, false)
  }

  const chooseReasoningEffort = (value) => {
    if (!value || value === activeReasoningEffort) return
    save({ reasoningEffort: value }, false)
  }

  const choosePhoneticMode = (value) => {
    if (!value || value === activePhoneticMode) return
    save({ phoneticMode: value }, false)
  }

  const chooseLiveCoachMode = (value) => {
    if (!value || value === activeLiveCoachMode) return
    save({ liveCoachMode: value }, false)
  }

  const chooseTtsAccent = (value) => {
    if (!value || value === activeTtsAccent) return
    save({ ttsAccent: value }, false)
  }

  const chooseTtsRate = (value) => {
    if (!value || value === activeTtsRate) return
    save({ ttsRate: value }, false)
  }

  const chooseTtsAutoWord = (value) => {
    if (!value || value === activeTtsAutoWord) return
    save({ ttsAutoWord: value }, false)
  }

  const toggleWeeklyReport = async () => {
    if (weeklyBusy) return
    const nextEnabled = !Boolean(weekly && weekly.enabled)
    setWeeklyBusy(true)
    setError('')
    try {
      const status = await api(nextEnabled ? '/weekly/subscribe' : '/weekly/unsubscribe', {
        method: 'POST',
        body: JSON.stringify({}),
      })
      store.setWeekly(status)
      setData((prev) => {
        if (!prev || !prev.settings) return prev
        const next = { ...prev, settings: { ...prev.settings, weeklyReport: Boolean(status.enabled) } }
        cachedSettings = next
        lastConfirmedRef.current = next
        return next
      })
    } catch (e) {
      setError((e && e.message) || '更新周报订阅失败')
    } finally {
      setWeeklyBusy(false)
    }
  }

  const addCustom = (rawLabel) => {
    const label = String(rawLabel || '').trim()
    if (!label) return Promise.resolve(false)
    return save(
      (latest) => {
        const base = latest && Array.isArray(latest.customTopics) ? latest.customTopics : customTopicsRef.current
        return { customTopics: base.concat({ label }) }
      },
      false,
      null,
    )
  }

  const removeCustom = (id) => {
    const nextTopics = customTopicsRef.current.filter((item) => item.id !== id)
    customTopicsRef.current = nextTopics
    save(
      (latest) => {
        const base = latest && Array.isArray(latest.customTopics) ? latest.customTopics : customTopicsRef.current
        return { customTopics: base.filter((item) => item.id !== id) }
      },
      id === activeId,
      { customTopics: nextTopics },
    )
  }

  const setRetries = (value) => {
    const next = Math.max(0, Math.min(5, Number(value) || 0))
    if (next === settings.bankRetries) return
    save({ bankRetries: next }, false)
  }

  return {
    data,
    loading,
    error,
    setError,
    settings,
    directions,
    levels,
    retentions,
    reasoningEfforts,
    phoneticModes,
    liveCoachModes,
    ttsAccents,
    ttsRates,
    ttsAutoModes,
    customTopics,
    activeId,
    activeLevel,
    activeRetention,
    activeReasoningEffort,
    activePhoneticMode,
    activeLiveCoachMode,
    activeTtsAccent,
    activeTtsRate,
    activeTtsAutoWord,
    banks,
    activeBankId,
    builtinBanks,
    customBanks,
    activeBankObj,
    bankNotice,
    setBankNotice,
    weekly,
    weeklyBusy,
    toggleWeeklyReport,
    save,
    chooseDirection,
    chooseReportLevel,
    chooseRetention,
    chooseReasoningEffort,
    choosePhoneticMode,
    chooseLiveCoachMode,
    chooseTtsAccent,
    chooseTtsRate,
    chooseTtsAutoWord,
    addCustom,
    removeCustom,
    setRetries,
    chooseBank,
    removeBank,
    handleBankImported,
  }
}
