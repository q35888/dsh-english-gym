import { getDb } from '#core/db.js'
import { ensureBuiltinWordBanks } from '#features/word/wordBanks.js'

function mapLookupRow(row, fallbackKey) {
  if (!row) return null
  const word = String(row.word || fallbackKey || '').trim()
  const meaning = String(row.meaning || '').trim()
  const pos = String(row.pos || '').trim()
  const uk = String(row.uk || '').trim()
  const us = String(row.us || '').trim()
  const phonetic = String(row.phonetic || '').trim()
  if (!word || (!meaning && !pos && !uk && !us && !phonetic)) return null
  return {
    wordKey: row.word_key || fallbackKey,
    word,
    entryType: row.entry_type || 'word',
    meaning,
    pos,
    uk,
    us,
    phonetic,
  }
}

/**
 * 按精确 word_key 查询本地 SQLite 词库（合并当前词库的自定义覆写）。
 * 纯只读查询，不写入任何学习记录或记忆状态。
 */
export function findWordEntryByKey(dir, rawKey, { bankId = '' } = {}) {
  const key = String(rawKey || '').trim().toLowerCase()
  if (!key || !dir) return null
  ensureBuiltinWordBanks(dir)
  const db = getDb(dir)
  const targetBankId = String(bankId || '').trim()

  if (targetBankId) {
    const row = db
      .prepare(
        `SELECT
           w.word_key,
           COALESCE(NULLIF(wbi.word_override, ''), w.word) AS word,
           w.entry_type,
           COALESCE(NULLIF(wbi.meaning_override, ''), w.meaning) AS meaning,
           COALESCE(NULLIF(wbi.pos_override, ''), w.pos) AS pos,
           COALESCE(NULLIF(wbi.uk_override, ''), w.uk) AS uk,
           COALESCE(NULLIF(wbi.us_override, ''), w.us) AS us,
           COALESCE(NULLIF(wbi.phonetic_override, ''), w.phonetic) AS phonetic
         FROM words w
         LEFT JOIN word_bank_items wbi
           ON wbi.word_key = w.word_key AND wbi.bank_id = ?
         WHERE w.word_key = ?
         LIMIT 1`,
      )
      .get(targetBankId, key)
    return mapLookupRow(row, key)
  }

  const row = db
    .prepare(
      `SELECT word_key, word, entry_type, meaning, pos, uk, us, phonetic
       FROM words
       WHERE word_key = ?
       LIMIT 1`,
    )
    .get(key)
  return mapLookupRow(row, key)
}
