import { useEffect, useReducer, useRef } from 'react'
import { DEFAULT_SETTINGS } from '#shared/constants.js'
import { api } from './api.js'

let statsReqSeq = 0

// Shared state between the inline pill and the floating board.
export const store = {
  open: false,
  stats: null,
  sessionId: '',
  wordModeRequest: null,
  openCoachRequest: null,
  openWeeklyRequest: null,
  coach: { analyzing: false, unread: 0, latest: null, rev: 0 },
  weekly: {
    enabled: false,
    generating: false,
    unread: 0,
    scheduleId: '',
    dshStatus: 'off',
    weekday: null,
    time: '',
    timeZone: '',
    anchorAt: null,
    lastDeliveryAt: null,
    latest: null,
    rev: 0,
  },
  settings: { ...DEFAULT_SETTINGS },
  ttsReady: false,
  burst: 0,
  dataRev: 0,
  wordBankRev: 0,
  listeners: new Set(),
  emit() {
    for (const l of Array.from(this.listeners)) l()
  },
  subscribe(l) {
    this.listeners.add(l)
    return () => this.listeners.delete(l)
  },
  setOpen(v) {
    this.open = v
    this.emit()
  },
  toggle() {
    this.setOpen(!this.open)
  },
  openWordReview() {
    this.open = true
    this.wordModeRequest = { mode: 'review', tick: Date.now() }
    this.emit()
  },
  openCoach() {
    this.open = true
    this.openCoachRequest = { tick: Date.now() }
    this.emit()
  },
  openWeekly() {
    this.open = true
    this.openWeeklyRequest = { tick: Date.now() }
    this.emit()
  },
  setCoach(patch) {
    if (!patch || typeof patch !== 'object') return
    this.coach = { ...this.coach, ...patch }
    this.emit()
  },
  bumpCoachRev() {
    this.coach = { ...this.coach, rev: (this.coach.rev || 0) + 1 }
    this.emit()
  },
  setWeekly(patch) {
    if (!patch || typeof patch !== 'object') return
    this.weekly = { ...this.weekly, ...patch }
    if (typeof patch.enabled === 'boolean') {
      this.settings = { ...this.settings, weeklyReport: patch.enabled }
    }
    this.emit()
  },
  bumpWeeklyRev() {
    this.weekly = { ...this.weekly, rev: (this.weekly.rev || 0) + 1 }
    this.emit()
  },
  notifyDataCleared() {
    this.dataRev += 1
    this.emit()
  },
  notifyWordBankChanged() {
    this.wordBankRev += 1
    this.emit()
  },
  setStats(s, { syncCoach = false } = {}) {
    this.stats = s
    if (s && s.word && typeof s.word.firstLetterHint === 'boolean') {
      this.settings = {
        ...this.settings,
        wordFirstLetterHint: s.word.firstLetterHint,
      }
    }
    if (typeof s?.word?.autoExpandMorpheme === 'boolean') {
      this.settings = { ...this.settings, wordAutoExpandMorpheme: s.word.autoExpandMorpheme }
    }
    if (s && s.tts && typeof s.tts === 'object') {
      if (typeof s.tts.enabled === 'boolean' && typeof s.tts.onCorrect === 'boolean') this.ttsReady = true
      this.settings = {
        ...this.settings,
        ttsEnabled: s.tts.enabled !== false,
        ttsAccent: s.tts.accent || this.settings.ttsAccent,
        ttsRate: s.tts.rate || this.settings.ttsRate,
        ttsAutoWord: s.tts.autoWord || this.settings.ttsAutoWord,
        ttsWordContent: s.tts.wordContent || this.settings.ttsWordContent,
        ttsOnCorrect: s.tts.onCorrect ?? this.settings.ttsOnCorrect,
      }
    }
    if (s && s.coach && typeof s.coach === 'object') {
      this.settings = {
        ...this.settings,
        liveCoach: Boolean(s.coach.enabled),
        liveCoachMode: s.coach.mode || this.settings.liveCoachMode,
      }
      if (!this.sessionId || syncCoach) {
        this.coach = {
          ...this.coach,
          unread: Number(s.coach.unread) || 0,
          latest: s.coach.latest !== undefined ? s.coach.latest : this.coach.latest,
          ...(typeof s.coach.analyzing === 'boolean' ? { analyzing: s.coach.analyzing } : {}),
        }
      }
    }
    if (s && s.weekly && typeof s.weekly === 'object') {
      const nextEnabled = Boolean(s.weekly.enabled)
      const nextScheduleId = s.weekly.scheduleId || ''
      const sameSchedule =
        this.weekly.enabled === nextEnabled &&
        this.weekly.scheduleId === nextScheduleId
      this.settings = {
        ...this.settings,
        weeklyReport: nextEnabled,
      }
      this.weekly = {
        ...this.weekly,
        enabled: nextEnabled,
        generating: Boolean(s.weekly.generating),
        unread: Number(s.weekly.unread) || 0,
        scheduleId: nextScheduleId,
        dshStatus: s.weekly.dshStatus || (nextEnabled ? 'active' : 'off'),
        weekday: s.weekly.weekday || null,
        time: s.weekly.time || '',
        timeZone: s.weekly.timeZone || '',
        anchorAt: s.weekly.anchorAt || null,
        lastDeliveryAt:
          s.weekly.lastDeliveryAt !== undefined && s.weekly.lastDeliveryAt !== null
            ? s.weekly.lastDeliveryAt
            : sameSchedule
              ? this.weekly.lastDeliveryAt
              : null,
        latest: s.weekly.latest !== undefined ? s.weekly.latest : this.weekly.latest,
      }
    }
    this.emit()
  },
  setWordSrs(wordSrs) {
    if (wordSrs && typeof wordSrs === 'object') {
      this.stats = { ...(this.stats || {}), wordSrs, reviewCount: Number(wordSrs.due) || 0 }
      this.emit()
    }
  },
  setSessionId(id) {
    const next = typeof id === 'string' ? id : ''
    if (this.sessionId === next) return
    this.sessionId = next
    this.coach = { ...this.coach, analyzing: false, unread: 0, latest: null }
    this.emit()
  },
  setSettings(s) {
    if (s && typeof s === 'object') {
      if (typeof s.ttsEnabled === 'boolean' && typeof s.ttsOnCorrect === 'boolean') this.ttsReady = true
      this.settings = { ...this.settings, ...s }
      this.emit()
    }
  },
  celebrate() {
    if (this.settings && this.settings.confetti === false) return
    this.burst += 1
    this.emit()
  },
}

export async function refreshStats() {
  const sid = store.sessionId || ''
  const seq = ++statsReqSeq
  try {
    const path = sid ? '/state?sessionId=' + encodeURIComponent(sid) : '/state'
    const data = await api(path)
    if (seq !== statsReqSeq || sid !== (store.sessionId || '')) return
    store.setStats(data, { syncCoach: true })
  } catch {
    /* ignore */
  }
}

export function shallowEqual(a, b) {
  if (Object.is(a, b)) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  const keysA = Object.keys(a)
  const keysB = Object.keys(b)
  if (keysA.length !== keysB.length) return false
  for (const k of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, k) || !Object.is(a[k], b[k])) return false
  }
  return true
}

export function useSharedSelector(selector, isEqual = Object.is) {
  const selectorRef = useRef(selector)
  selectorRef.current = selector
  const isEqualRef = useRef(isEqual)
  isEqualRef.current = isEqual

  const slice = selector(store)
  const sliceRef = useRef(slice)
  sliceRef.current = slice
  const [, force] = useReducer((x) => x + 1, 0)

  useEffect(() => {
    const check = () => {
      const next = selectorRef.current(store)
      if (!isEqualRef.current(sliceRef.current, next)) {
        sliceRef.current = next
        force()
      }
    }
    return store.subscribe(check)
  }, [])

  return slice
}
