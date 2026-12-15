import {
  BUILTIN_TOPICS,
  DEFAULT_SETTINGS,
  FSRS_RETENTIONS,
  LIVE_COACH_MODES,
  MAX_BANK_RETRIES,
  WORD_LEARNING_MODES,
  PHONETIC_MODES,
  REASONING_EFFORTS,
  REPORT_LEVELS,
  TTS_ACCENTS,
  TTS_AUTO_MODES,
  TTS_RATES,
} from '#shared/constants.js'
import { normalizeLearningModel } from './settingsModels.js'
import { readSettings, writeSettings } from './settingsRepo.js'

export {
  PHONETIC_MODES,
  REASONING_EFFORTS,
  REPORT_LEVELS,
  TTS_ACCENTS,
  TTS_AUTO_MODES,
  TTS_RATES,
}

export function normalizeReportLevel(value, fallback = 'B1') {
  const code = String(value || '').trim().toUpperCase()
  if (REPORT_LEVELS.some((item) => item.id === code)) return code
  const fb = String(fallback || '').trim().toUpperCase()
  if (REPORT_LEVELS.some((item) => item.id === fb)) return fb
  return 'B1'
}

export function normalizeFsrsRetention(value, fallback = 0.9) {
  const isValidNum = value !== null && value !== undefined && value !== '' && typeof value !== 'boolean'
  const num = isValidNum ? Number(value) : NaN
  if (!Number.isFinite(num)) {
    const fbValid = fallback !== null && fallback !== undefined && fallback !== '' && typeof fallback !== 'boolean'
    const fb = fbValid ? Number(fallback) : NaN
    return Number.isFinite(fb) ? Math.round(Math.min(0.97, Math.max(0.75, fb)) * 100) / 100 : 0.9
  }
  return Math.round(Math.min(0.97, Math.max(0.75, num)) * 100) / 100
}

export function normalizeReasoningEffort(value, fallback = 'off') {
  const id = String(value || '').trim().toLowerCase()
  if (REASONING_EFFORTS.some((item) => item.id === id)) return id
  const fb = String(fallback || '').trim().toLowerCase()
  if (REASONING_EFFORTS.some((item) => item.id === fb)) return fb
  return 'off'
}

export function normalizePhoneticMode(value, fallback = 'ipa') {
  const id = String(value || '').trim().toLowerCase()
  if (PHONETIC_MODES.some((item) => item.id === id)) return id
  const fb = String(fallback || '').trim().toLowerCase()
  if (PHONETIC_MODES.some((item) => item.id === fb)) return fb
  return 'ipa'
}

export function normalizeLiveCoachMode(value, fallback = 'both') {
  const id = String(value || '').trim().toLowerCase()
  if (LIVE_COACH_MODES.some((item) => item.id === id)) return id
  const fb = String(fallback || '').trim().toLowerCase()
  if (LIVE_COACH_MODES.some((item) => item.id === fb)) return fb
  return 'both'
}

export function normalizeTtsAccent(value, fallback = 'us') {
  const id = String(value || '').trim().toLowerCase()
  if (TTS_ACCENTS.some((item) => item.id === id)) return id
  const fb = String(fallback || '').trim().toLowerCase()
  if (TTS_ACCENTS.some((item) => item.id === fb)) return fb
  return 'us'
}

export function normalizeTtsRate(value, fallback = 'normal') {
  const id = String(value || '').trim().toLowerCase()
  if (TTS_RATES.some((item) => item.id === id)) return id
  const fb = String(fallback || '').trim().toLowerCase()
  if (TTS_RATES.some((item) => item.id === fb)) return fb
  return 'normal'
}

export function normalizeTtsAutoWord(value, fallback = 'after') {
  const id = String(value || '').trim().toLowerCase()
  if (TTS_AUTO_MODES.some((item) => item.id === id)) return id
  const fb = String(fallback || '').trim().toLowerCase()
  if (TTS_AUTO_MODES.some((item) => item.id === fb)) return fb
  return 'after'
}

export function normalizeBankRetries(value) {
  const num = Number(value)
  if (!Number.isFinite(num)) return DEFAULT_SETTINGS.bankRetries
  return Math.max(0, Math.min(MAX_BANK_RETRIES, Math.round(num)))
}

const CUSTOM_ID_RE = /^ct-[a-z0-9-]{4,64}$/
const MAX_CUSTOM_TOPICS = 40
const MAX_LABEL_LENGTH = 40

function makeCustomId() {
  return `ct-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

function cleanLabel(value) {
  return String(value == null ? '' : value).trim().replace(/\s+/g, ' ').slice(0, MAX_LABEL_LENGTH)
}

/** Keep only well-formed custom directions, assign ids, and dedupe by label. */
export function normalizeCustomTopics(list) {
  if (!Array.isArray(list)) return []
  const seen = new Set()
  const result = []
  for (const raw of list) {
    const value = typeof raw === 'string' ? { label: raw } : raw || {}
    const label = cleanLabel(value.label || value.topic || value.name)
    if (!label) continue
    const key = label.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    const id = typeof value.id === 'string' && CUSTOM_ID_RE.test(value.id) ? value.id : makeCustomId()
    result.push({ id, label, topic: label })
    if (result.length >= MAX_CUSTOM_TOPICS) break
  }
  return result
}

export function normalizeSettings(raw, fallbackLevel) {
  const source = raw && typeof raw === 'object' ? raw : {}
  const customTopics = normalizeCustomTopics(source.customTopics)
  let topicId = typeof source.topicId === 'string' && source.topicId ? source.topicId : DEFAULT_SETTINGS.topicId
  if (![...BUILTIN_TOPICS, ...customTopics].some((item) => item.id === topicId)) {
    topicId = DEFAULT_SETTINGS.topicId
  }
  return {
    confetti: source.confetti !== false,
    topicId,
    customTopics,
    bankLink: source.bankLink !== false,
    bankRetries: normalizeBankRetries(source.bankRetries),
    sessionLink: source.sessionLink === true,
    reportLevel: normalizeReportLevel(source.reportLevel, fallbackLevel || DEFAULT_SETTINGS.reportLevel),
    fsrsRetention: normalizeFsrsRetention(source.fsrsRetention, DEFAULT_SETTINGS.fsrsRetention),
    // 没设置过时保留旧版配置文件的优先级；显式 null 才表示切回 DSH。
    ...(source.learningModel !== undefined ? { learningModel: normalizeLearningModel(source.learningModel) } : {}),
    reasoningEffort: normalizeReasoningEffort(source.reasoningEffort, DEFAULT_SETTINGS.reasoningEffort),
    phoneticMode: normalizePhoneticMode(source.phoneticMode, DEFAULT_SETTINGS.phoneticMode),
    liveCoach: source.liveCoach === true,
    liveCoachMode: normalizeLiveCoachMode(source.liveCoachMode, DEFAULT_SETTINGS.liveCoachMode),
    weeklyReport: source.weeklyReport === true,
    wordFirstLetterHint: source.wordFirstLetterHint === true,
    wordAutoExpandMorpheme: source.wordAutoExpandMorpheme === true,
    wordLearningMode: WORD_LEARNING_MODES.some((m) => m.id === source.wordLearningMode)
      ? source.wordLearningMode : DEFAULT_SETTINGS.wordLearningMode,
    ttsEnabled: source.ttsEnabled !== false,
    ttsAccent: normalizeTtsAccent(source.ttsAccent, DEFAULT_SETTINGS.ttsAccent),
    ttsRate: normalizeTtsRate(source.ttsRate, DEFAULT_SETTINGS.ttsRate),
    ttsAutoWord: normalizeTtsAutoWord(source.ttsAutoWord, DEFAULT_SETTINGS.ttsAutoWord),
    ttsWordContent: source.ttsWordContent === 'sentence' ? 'sentence' : DEFAULT_SETTINGS.ttsWordContent,
    // 旧版明确关闭了自动朗读时，升级后不主动发声。
    ttsOnCorrect: typeof source.ttsOnCorrect === 'boolean' ? source.ttsOnCorrect : source.ttsAutoWord !== 'off',
  }
}

export function listDirections(settings) {
  const normalized = normalizeSettings(settings)
  return [
    ...BUILTIN_TOPICS.map((item) => ({ ...item, builtin: true })),
    ...normalized.customTopics.map((item) => ({ ...item, builtin: false })),
  ]
}

export function selectedTopic(settings, fallback) {
  const normalized = normalizeSettings(settings)
  const match = listDirections(normalized).find((item) => item.id === normalized.topicId)
  if (match) return match.topic
  return fallback || 'AI and technology'
}

export function createSettingsService({ dir, conf }) {
  const defaultLevel = normalizeReportLevel(conf && conf.level, DEFAULT_SETTINGS.reportLevel)

  function getLearningModel() {
    const { learningModel } = readSettings(dir)
    return learningModel === undefined ? conf : normalizeLearningModel(learningModel)
  }

  function get() {
    const settings = normalizeSettings(readSettings(dir), defaultLevel)
    if (settings.learningModel === undefined) settings.learningModel = normalizeLearningModel(conf)
    return {
      settings,
      directions: listDirections(settings),
      levels: REPORT_LEVELS,
      retentions: FSRS_RETENTIONS,
      reasoningEfforts: REASONING_EFFORTS,
      phoneticModes: PHONETIC_MODES,
      liveCoachModes: LIVE_COACH_MODES,
      ttsAccents: TTS_ACCENTS,
      ttsRates: TTS_RATES,
      ttsAutoModes: TTS_AUTO_MODES,
    }
  }

  function update(patch) {
    const current = normalizeSettings(readSettings(dir), defaultLevel)
    const next = { ...current, customTopics: current.customTopics.map((item) => ({ ...item })) }
    const body = patch && typeof patch === 'object' ? patch : {}

    if (typeof body.confetti === 'boolean') next.confetti = body.confetti
    if (typeof body.bankLink === 'boolean') next.bankLink = body.bankLink
    if (body.bankRetries !== undefined) next.bankRetries = normalizeBankRetries(body.bankRetries)
    if (typeof body.sessionLink === 'boolean') next.sessionLink = body.sessionLink
    if (typeof body.reportLevel === 'string' && body.reportLevel.trim()) {
      next.reportLevel = normalizeReportLevel(body.reportLevel, next.reportLevel)
    }
    if (body.fsrsRetention !== undefined) {
      next.fsrsRetention = normalizeFsrsRetention(body.fsrsRetention, next.fsrsRetention)
    }
    if (body.learningModel !== undefined) next.learningModel = normalizeLearningModel(body.learningModel)
    if (body.reasoningEffort !== undefined) {
      next.reasoningEffort = normalizeReasoningEffort(body.reasoningEffort, next.reasoningEffort)
    }
    if (body.phoneticMode !== undefined) {
      next.phoneticMode = normalizePhoneticMode(body.phoneticMode, next.phoneticMode)
    }
    if (typeof body.liveCoach === 'boolean') next.liveCoach = body.liveCoach
    if (body.liveCoachMode !== undefined) {
      next.liveCoachMode = normalizeLiveCoachMode(body.liveCoachMode, next.liveCoachMode)
    }
    if (typeof body.weeklyReport === 'boolean') next.weeklyReport = body.weeklyReport
    if (typeof body.wordFirstLetterHint === 'boolean') next.wordFirstLetterHint = body.wordFirstLetterHint
    if (typeof body.wordAutoExpandMorpheme === 'boolean') next.wordAutoExpandMorpheme = body.wordAutoExpandMorpheme
    if (WORD_LEARNING_MODES.some((m) => m.id === body.wordLearningMode)) next.wordLearningMode = body.wordLearningMode
    if (typeof body.ttsEnabled === 'boolean') next.ttsEnabled = body.ttsEnabled
    if (body.ttsAccent !== undefined) next.ttsAccent = normalizeTtsAccent(body.ttsAccent, next.ttsAccent)
    if (body.ttsRate !== undefined) next.ttsRate = normalizeTtsRate(body.ttsRate, next.ttsRate)
    if (body.ttsAutoWord !== undefined) next.ttsAutoWord = normalizeTtsAutoWord(body.ttsAutoWord, next.ttsAutoWord)
    if (body.ttsWordContent === 'word' || body.ttsWordContent === 'sentence') next.ttsWordContent = body.ttsWordContent
    if (typeof body.ttsOnCorrect === 'boolean') next.ttsOnCorrect = body.ttsOnCorrect
    if (Array.isArray(body.customTopics)) next.customTopics = normalizeCustomTopics(body.customTopics)
    if (typeof body.topicId === 'string' && body.topicId) {
      const known = listDirections(next).some((item) => item.id === body.topicId)
      if (known) next.topicId = body.topicId
    }
    // Removing the selected custom direction must not leave a dangling id.
    if (!listDirections(next).some((item) => item.id === next.topicId)) {
      next.topicId = BUILTIN_TOPICS[0].id
    }
    writeSettings(dir, next)
    return get()
  }

  function getTopic() {
    const { settings } = get()
    return selectedTopic(settings, conf && conf.topic)
  }

  function getReportLevel() {
    return get().settings.reportLevel
  }

  function getReasoningEffort() {
    return get().settings.reasoningEffort
  }

  return { get, update, getTopic, getReportLevel, getReasoningEffort, getLearningModel }
}
