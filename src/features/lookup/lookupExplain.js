import { completeText, extractJson, hasLlm } from '#core/llm.js'
import { HttpError } from '#core/errors.js'
import { isCleanPhonetic, normalizePhonetic } from '#features/word/wordText.js'

const LOOKUP_SYSTEM =
  'You are a concise bilingual English-Chinese dictionary assistant for Chinese software engineers and learners. ' +
  'Given an English word or short phrase (and optionally its surrounding sentence), explain its meaning in natural, concise Simplified Chinese. ' +
  'Reply with a single valid JSON object only, no markdown fences or extra prose.'

function cleanLine(value, maxLen) {
  return String(value == null ? '' : value)
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen)
}

function cleanIpa(value) {
  const norm = normalizePhonetic(value)
  return norm && isCleanPhonetic(norm) ? norm : ''
}

function createAbortError() {
  const err = new Error('查询已取消')
  err.name = 'AbortError'
  return err
}

function isAbortFailure(err, signal) {
  if (signal && signal.aborted) return true
  if (!err) return false
  if (err.name === 'AbortError' || err.code === 'ABORT_ERR') return true
  return /aborted/i.test(String(err.message || ''))
}

function buildLookupPrompt({ query, kind, context }) {
  const cleanCtx = cleanLine(context, 360)
  const parts = [
    `Target (${kind}): ${query}`,
    cleanCtx ? `Context sentence: ${cleanCtx}` : '',
    'Return JSON with keys:',
    kind === 'phrase'
      ? '{"pos":"phrase","meaning":"贴合语境的简明中文释义（20-60字）","contextNote":"1句简短用法或语域说明（可空）"}'
      : '{"phonetic":"通用国际音标，不含斜杠","uk":"英式音标，不含斜杠（可空）","us":"美式音标，不含斜杠（可空）","pos":"词性缩写如 n/v/adj/adv","meaning":"贴合语境的简明中文释义（10-50字）","contextNote":"1句简短用法或搭配说明（可空）"}',
  ]
  return parts.filter(Boolean).join('\n')
}

/**
 * 使用独立学习模型对本地词库未命中词、多词短语或指定原句做语境解析。
 * 纯只读查询，不落库、不写入记忆状态。
 */
export async function explainLookupWithContext(ctx, config, { query, kind, context = '', signal = null } = {}) {
  if (signal && signal.aborted) throw createAbortError()
  if (!hasLlm(ctx)) {
    throw new HttpError(503, '当前未配置可用的学习模型，暂无法进行语境解析。')
  }

  let rawText = ''
  try {
    rawText = await completeText(ctx, config, {
      system: LOOKUP_SYSTEM,
      prompt: buildLookupPrompt({ query, kind, context }),
      temperature: 0.2,
      maxTokens: 280,
      purpose: 'english-gym-lookup',
      reasoningEffort: 'low',
      timeoutMs: 25_000,
      signal,
    })
  } catch (err) {
    if (isAbortFailure(err, signal)) throw createAbortError()
    const msg = String((err && err.message) || '')
    if (/timed out/i.test(msg)) {
      throw new HttpError(504, '语境解析超时，请稍后重试。')
    }
    throw new HttpError(502, '语境解析暂不可用，请稍后重试。')
  }

  if (signal && signal.aborted) throw createAbortError()

  const parsed = extractJson(rawText)
  const meaning = cleanLine(parsed && parsed.meaning, 140)
  if (!meaning) {
    throw new HttpError(502, '语境解析返回格式异常，请稍后重试。')
  }

  const phonetic = cleanIpa(parsed && parsed.phonetic)
  const uk = cleanIpa(parsed && parsed.uk)
  const us = cleanIpa(parsed && parsed.us)
  const pos = cleanLine(parsed && parsed.pos, 24) || (kind === 'phrase' ? 'phrase' : '')
  const contextNote = cleanLine(parsed && (parsed.contextNote || parsed.context_note || parsed.note), 140)

  return {
    meaning,
    pos,
    phonetic,
    uk,
    us,
    contextNote,
  }
}
