import { dayKey } from '#core/date.js'
import { readTodayStats, readTotals, readWordTotals } from '#features/activity/activityRepo.js'
import { currentStreak, readCurrentStreak } from '#features/activity/activityService.js'
import { countUnreadCoachEntries, getLatestCoachEntry } from '#features/coach/coachRepo.js'
import { readSettings } from '#features/settings/settingsRepo.js'
import { normalizeSettings } from '#features/settings/settingsService.js'
import { resolveActiveBank } from '#features/word/wordBanks.js'
import { getAllWordMemory } from '#features/word/wordRepo.js'
import { summarizeBankMemory } from '#features/word/wordScheduler.js'

function formatSummary({
  conf,
  streakDays,
  totals,
  today,
  word,
  bank,
  wordMemory,
  settings,
  coachSummary,
  weeklySvc,
}) {
  const answered = Number(totals.answered) || 0
  const correct = Number(totals.correct) || 0
  const wordAnswered = Number(word.answered) || 0
  const wordCorrect = Number(word.correct) || 0
  const bankEntries = bank && Array.isArray(bank.entries) ? bank.entries : []
  const bankCount = bankEntries.length
  const wordSrs = summarizeBankMemory(bankEntries, wordMemory, Date.now())
  const normSettings = normalizeSettings(settings, conf && conf.level)

  return {
    level: conf.level,
    streakDays,
    totals: { answered, correct },
    accuracy: answered ? Math.round((correct / answered) * 100) : 0,
    reviewCount: wordSrs.due,
    wordSrs,
    today: { answered: today.answered || 0, correct: today.correct || 0 },
    word: {
      answered: wordAnswered,
      correct: wordCorrect,
      accuracy: wordAnswered ? Math.round((wordCorrect / wordAnswered) * 100) : 0,
      firstLetterHint: normSettings.wordFirstLetterHint,
      autoExpandMorpheme: normSettings.wordAutoExpandMorpheme,
    },
    wordBankSize: bankCount,
    wordBank: { id: (bank && bank.id) || 'builtin', name: (bank && bank.name) || '单词', count: bankCount },
    coach: {
      enabled: normSettings.liveCoach,
      mode: normSettings.liveCoachMode,
      unread: coachSummary.unread,
      latest: coachSummary.latest,
    },
    tts: {
      enabled: normSettings.ttsEnabled,
      accent: normSettings.ttsAccent,
      rate: normSettings.ttsRate,
      autoWord: normSettings.ttsAutoWord,
      wordContent: normSettings.ttsWordContent,
      onCorrect: normSettings.ttsOnCorrect,
    },
    ...(weeklySvc ? { weekly: weeklySvc.getQuickSummary() } : {}),
  }
}

/**
 * Incremental `/state` summary builder: reads only the scalar counters, settings,
 * active bank, word_memory, and unread counts without scanning `study_log` or `pending_items`.
 */
export function buildSummary({ dir, conf, weeklySvc = null, sessionId = '' }) {
  const sid = typeof sessionId === 'string' ? sessionId.trim() : ''
  const coachTarget = sid ? { sessionId: sid, scope: 'session' } : { sessionId: '', scope: 'all' }
  return formatSummary({
    conf,
    streakDays: readCurrentStreak(dir),
    totals: readTotals(dir),
    today: readTodayStats(dir, dayKey()),
    word: readWordTotals(dir),
    bank: resolveActiveBank(dir),
    wordMemory: getAllWordMemory(dir),
    settings: readSettings(dir),
    coachSummary: {
      unread: countUnreadCoachEntries(dir, coachTarget),
      latest: getLatestCoachEntry(dir, coachTarget),
    },
    weeklySvc,
  })
}

/**
 * Legacy-compatible `summarize(state, conf, dir, weeklySvc)` retained for existing unit tests.
 */
export function summarize(state, conf, dir, weeklySvc = null) {
  const s = state && typeof state === 'object' ? state : {}
  const daily = s.daily || {}
  return formatSummary({
    conf,
    streakDays: currentStreak(s),
    totals: s.totals || { answered: 0, correct: 0 },
    today: daily[dayKey()] || { answered: 0, correct: 0 },
    word: s.word || { answered: 0, correct: 0 },
    bank: resolveActiveBank(dir, s),
    wordMemory: s.wordMemory || {},
    settings: s.settings || {},
    coachSummary: {
      unread: countUnreadCoachEntries(dir),
      latest: getLatestCoachEntry(dir),
    },
    weeklySvc,
  })
}
