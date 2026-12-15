import { HttpError } from '#core/errors.js'
import { ensureBuiltinWordBanks } from '#features/word/wordBanks.js'
import { readWordBankId } from '#features/word/wordRepo.js'
import { explainLookupWithContext } from './lookupExplain.js'
import { generateLemmaCandidates, normalizeLookupQuery } from './lookupLemma.js'
import { findWordEntryByKey } from './lookupRepo.js'

const CONTEXT_CACHE_MAX = 120

function createAbortError() {
  const err = new Error('查询已取消')
  err.name = 'AbortError'
  return err
}

function cleanContext(value) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, 360)
}

/**
 * 浮窗内查词服务：本地 24,120 词库秒查 + 词形还原 + 独立学习模型语境兜底。
 * 纯查询无副作用，不修改 FSRS 记忆状态或自定义词库。
 */
export function createLookupService({ dir, ctx = null, conf = null, getReasoningEffort = null }) {
  const contextCache = new Map()

  function resolveBankId(rawBankId) {
    const explicit = String(rawBankId || '').trim()
    if (explicit) return explicit
    return readWordBankId(dir) || 'builtin'
  }

  function getCachedContext(cacheKey) {
    const hit = contextCache.get(cacheKey)
    if (!hit) return null
    // 命中刷新 LRU 位置
    contextCache.delete(cacheKey)
    contextCache.set(cacheKey, hit)
    return hit
  }

  function setCachedContext(cacheKey, value) {
    if (contextCache.has(cacheKey)) contextCache.delete(cacheKey)
    contextCache.set(cacheKey, value)
    while (contextCache.size > CONTEXT_CACHE_MAX) {
      const oldest = contextCache.keys().next().value
      contextCache.delete(oldest)
    }
  }

  function lookupLocal({ text, bankId } = {}) {
    const parsed = normalizeLookupQuery(text)
    if (parsed.kind === 'empty' || parsed.kind === 'invalid') {
      return {
        query: '',
        kind: parsed.kind,
        found: false,
        matchedWord: '',
        lemmaFrom: '',
        pos: '',
        meaning: '',
        uk: '',
        us: '',
        phonetic: '',
        needsContext: false,
      }
    }

    ensureBuiltinWordBanks(dir)
    const targetBankId = resolveBankId(bankId)

    if (parsed.kind === 'word') {
      const exact = findWordEntryByKey(dir, parsed.key, { bankId: targetBankId })
      const hit =
        exact ||
        (() => {
          for (const cand of generateLemmaCandidates(parsed.key)) {
            const found = findWordEntryByKey(dir, cand, { bankId: targetBankId })
            if (found) return found
          }
          return null
        })()

      if (hit) {
        const isLemma = hit.wordKey !== parsed.key
        return {
          query: parsed.query,
          kind: 'word',
          found: true,
          matchedWord: hit.word || hit.wordKey,
          lemmaFrom: isLemma ? hit.word || hit.wordKey : '',
          pos: hit.pos || '',
          meaning: hit.meaning || '',
          uk: hit.uk || '',
          us: hit.us || '',
          phonetic: hit.phonetic || '',
          needsContext: false,
        }
      }

      return {
        query: parsed.query,
        kind: 'word',
        found: false,
        matchedWord: parsed.query,
        lemmaFrom: '',
        pos: '',
        meaning: '',
        uk: '',
        us: '',
        phonetic: '',
        needsContext: true,
      }
    }

    // 多词短语：先看本地词库是否恰好收录为固定短语，否则自动走 AI 语境解析
    const phraseHit = findWordEntryByKey(dir, parsed.key, { bankId: targetBankId })
    if (phraseHit && phraseHit.meaning) {
      return {
        query: parsed.query,
        kind: 'phrase',
        found: true,
        matchedWord: phraseHit.word || parsed.query,
        lemmaFrom: '',
        pos: phraseHit.pos || 'phrase',
        meaning: phraseHit.meaning,
        uk: phraseHit.uk || '',
        us: phraseHit.us || '',
        phonetic: phraseHit.phonetic || '',
        needsContext: false,
      }
    }

    return {
      query: parsed.query,
      kind: 'phrase',
      found: false,
      matchedWord: parsed.query,
      lemmaFrom: '',
      pos: 'phrase',
      meaning: '',
      uk: '',
      us: '',
      phonetic: '',
      needsContext: true,
    }
  }

  async function lookupContext({ text, context = '', bankId = '', signal = null } = {}) {
    if (signal && signal.aborted) throw createAbortError()

    const parsed = normalizeLookupQuery(text)
    if (parsed.kind === 'empty' || parsed.kind === 'invalid') {
      throw new HttpError(400, '请选择有效的英文单词或短语（最多 10 个词）。')
    }

    const cleanCtx = cleanContext(context)
    const targetBankId = resolveBankId(bankId)
    const cacheKey = `${parsed.kind}\0${parsed.key}\0${cleanCtx.toLowerCase()}`
    const cached = getCachedContext(cacheKey)
    if (cached) return { ...cached, bankId: targetBankId }

    const llmConfig = conf && typeof conf.getLearningModel === 'function' ? conf.getLearningModel() : conf
    const configWithEffort = getReasoningEffort
      ? { ...(llmConfig || {}), reasoningEffort: getReasoningEffort() }
      : llmConfig || {}

    const explained = await explainLookupWithContext(ctx, configWithEffort, {
      query: parsed.query,
      kind: parsed.kind,
      context: cleanCtx,
      signal,
    })

    const result = {
      query: parsed.query,
      kind: parsed.kind,
      found: true,
      source: 'ai',
      matchedWord: parsed.query,
      lemmaFrom: '',
      pos: explained.pos,
      meaning: explained.meaning,
      uk: explained.uk,
      us: explained.us,
      phonetic: explained.phonetic,
      contextNote: explained.contextNote,
      bankId: targetBankId,
    }

    if (!signal || !signal.aborted) {
      const { bankId: _ignore, ...cacheable } = result
      setCachedContext(cacheKey, cacheable)
    }
    return result
  }

  return {
    lookupLocal,
    lookupContext,
  }
}
