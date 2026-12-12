import { execFile } from 'node:child_process'
import { createHash, randomUUID } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import { HttpError } from '#core/errors.js'
import { normalizeTtsAccent, normalizeTtsRate } from '#features/settings/settingsService.js'
import { getPendingWord } from '#features/word/wordRepo.js'

const execFileAsync = promisify(execFile)

const MAX_TEXT_CHARS = 1200
const MAX_CACHE_FILES = 800
const MAX_CACHE_BYTES = 50 * 1024 * 1024
const EDGE_TIMEOUT_MS = 10_000
const SAY_TIMEOUT_MS = 10_000
const CACHE_VERSION = 'v1'

const EDGE_VOICES = {
  us: 'en-US-JennyNeural',
  uk: 'en-GB-SoniaNeural',
}

const EDGE_RATES = {
  slow: '-20%',
  normal: '+0%',
  fast: '+15%',
}

const SAY_VOICES = {
  us: 'Samantha',
  uk: 'Daniel',
}

const SAY_RATES = {
  slow: '125',
  normal: '175',
  fast: '205',
}

/** 清理用于朗读的英文文本：去除重读星号与多余空白并限制长度。 */
export function sanitizeTtsText(raw) {
  const cleaned = String(raw == null ? '' : raw)
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/[`*_~]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  // 长度按 Unicode 码点计算。超限时整段拒绝，不把残缺的录音当作成功结果缓存。
  if (cleaned.length > MAX_TEXT_CHARS && (cleaned.length > MAX_TEXT_CHARS * 2 || [...cleaned].length > MAX_TEXT_CHARS)) {
    throw new HttpError(413, `单次朗读最多 ${MAX_TEXT_CHARS} 个字符，请缩短文本后重试`)
  }
  return cleaned
}

/** 计算语音缓存哈希键。 */
export function buildTtsCacheKey(text, accent, rate) {
  return createHash('sha256')
    .update(`${CACHE_VERSION}|${accent}|${rate}|${text}`)
    .digest('hex')
    .slice(0, 24)
}

function resolveExecutable(candidates) {
  for (const candidate of candidates) {
    if (!candidate) continue
    if (candidate.includes('/')) {
      try {
        fs.accessSync(candidate, fs.constants.X_OK)
        return candidate
      } catch {
        /* 尝试下一候选路径 */
      }
    } else {
      return candidate
    }
  }
  return ''
}

function findEdgeTtsBin() {
  const home = os.homedir()
  return resolveExecutable([
    process.env.EDGE_TTS_BIN,
    path.join(home, '.local/bin/edge-tts'),
    '/opt/homebrew/bin/edge-tts',
    '/usr/local/bin/edge-tts',
    'edge-tts',
  ])
}

function findSayBin() {
  return resolveExecutable(['/usr/bin/say', 'say'])
}

function findAfconvertBin() {
  return resolveExecutable(['/usr/bin/afconvert', 'afconvert'])
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true })
}

function pruneCacheDir(cacheDir) {
  try {
    const names = fs.readdirSync(cacheDir).filter((n) => n.endsWith('.mp3'))
    if (names.length <= MAX_CACHE_FILES) {
      let total = 0
      const stats = []
      for (const name of names) {
        const full = path.join(cacheDir, name)
        try {
          const st = fs.statSync(full)
          total += st.size
          stats.push({ full, mtimeMs: st.mtimeMs, size: st.size })
        } catch {
          /* ignore */
        }
      }
      if (total <= MAX_CACHE_BYTES) return
      stats.sort((a, b) => a.mtimeMs - b.mtimeMs)
      for (const item of stats) {
        if (total <= MAX_CACHE_BYTES * 0.85) break
        try {
          fs.unlinkSync(item.full)
          total -= item.size
        } catch {
          /* ignore */
        }
      }
      return
    }
    const stats = names
      .map((name) => {
        const full = path.join(cacheDir, name)
        try {
          const st = fs.statSync(full)
          return { full, mtimeMs: st.mtimeMs, size: st.size }
        } catch {
          return null
        }
      })
      .filter(Boolean)
      .sort((a, b) => a.mtimeMs - b.mtimeMs)
    let total = stats.reduce((sum, item) => sum + item.size, 0)
    let remaining = stats.length
    for (const item of stats) {
      if (remaining <= Math.floor(MAX_CACHE_FILES * 0.85) && total <= MAX_CACHE_BYTES * 0.85) break
      try {
        fs.unlinkSync(item.full)
        total -= item.size
        remaining -= 1
      } catch {
        /* ignore */
      }
    }
  } catch {
    /* ignore */
  }
}

async function synthesizeWithEdgeTts({ text, accent, rate, tmpPath, edgeBin, publish }) {
  const voice = EDGE_VOICES[accent] || EDGE_VOICES.us
  const rateArg = EDGE_RATES[rate] || EDGE_RATES.normal
  try {
    await execFileAsync(
      edgeBin,
      ['--voice', voice, `--rate=${rateArg}`, '--text', text, '--write-media', tmpPath],
      { timeout: EDGE_TIMEOUT_MS, maxBuffer: 1024 * 1024 },
    )
    const buf = fs.readFileSync(tmpPath)
    if (!buf || buf.length < 128) {
      throw new Error('edge-tts returned empty audio')
    }
    publish(tmpPath)
    return { buffer: buf, contentType: 'audio/mpeg', engine: 'edge-tts' }
  } finally {
    fs.rmSync(tmpPath, { force: true })
  }
}

async function synthesizeWithMacSay({ text, accent, rate, sayBin, afconvertBin }) {
  if (!sayBin || process.platform !== 'darwin') {
    throw new Error('macOS say unavailable')
  }
  const voice = SAY_VOICES[accent] || SAY_VOICES.us
  const rateArg = SAY_RATES[rate] || SAY_RATES.normal
  const base = path.join(os.tmpdir(), `eg-tts-${randomUUID().slice(0, 10)}`)
  const aiffPath = `${base}.aiff`
  const m4aPath = `${base}.m4a`
  try {
    await execFileAsync(sayBin, ['-v', voice, '-r', rateArg, '-o', aiffPath, text], {
      timeout: SAY_TIMEOUT_MS,
      maxBuffer: 1024 * 1024,
    })
    if (afconvertBin) {
      await execFileAsync(afconvertBin, ['-f', 'm4af', '-d', 'aac', aiffPath, m4aPath], {
        timeout: SAY_TIMEOUT_MS,
        maxBuffer: 1024 * 1024,
      })
      const buf = fs.readFileSync(m4aPath)
      if (!buf || buf.length < 128) throw new Error('afconvert returned empty audio')
      return { buffer: buf, contentType: 'audio/mp4', engine: 'macos-say' }
    }
    const buf = fs.readFileSync(aiffPath)
    return { buffer: buf, contentType: 'audio/aiff', engine: 'macos-say' }
  } finally {
    for (const f of [aiffPath, m4aPath]) {
      try {
        fs.unlinkSync(f)
      } catch {
        /* ignore */
      }
    }
  }
}

/**
 * 创建语音朗读服务：优先读取磁盘缓存，未命中时调用 edge-tts 生成神经语音并落盘，
 * 断网或超时自动降级至 macOS 原生 say。
 */
export function createTtsService({ dir, getSettings = null, edgeTtsBin = null, sayBin = null, afconvertBin = null }) {
  const cacheDir = path.join(dir, 'tts-cache')
  let inflight = new Map()
  const activeTempFiles = new Set()
  const resolvedEdgeBin = edgeTtsBin !== null ? edgeTtsBin : findEdgeTtsBin()
  const resolvedSayBin = sayBin !== null ? sayBin : findSayBin()
  const resolvedAfconvertBin = afconvertBin !== null ? afconvertBin : findAfconvertBin()

  function resolveText(params = {}) {
    if (params.wordId) {
      const pending = getPendingWord(dir, String(params.wordId).trim())
      if (!pending || !pending.en) {
        throw new HttpError(404, '当前题目已失效，请刷新后重试')
      }
      if (params.content === 'sentence' && pending.example) {
        const sentence = sanitizeTtsText(pending.example)
        if (sentence) return sentence
      }
      return sanitizeTtsText(pending.en)
    }
    return sanitizeTtsText(params.text)
  }

  async function synthesize(params = {}) {
    const prefs = typeof getSettings === 'function' ? getSettings() || {} : {}
    if (prefs.ttsEnabled === false) throw new HttpError(403, '语音朗读已关闭')
    const accent = normalizeTtsAccent(params.accent, prefs.ttsAccent || 'us')
    const rate = normalizeTtsRate(params.rate, prefs.ttsRate || 'normal')
    const text = resolveText(params)
    if (!text) {
      throw new HttpError(400, '缺少可朗读的英文内容')
    }

    ensureDir(cacheDir)
    const key = buildTtsCacheKey(text, accent, rate)
    const cachedPath = path.join(cacheDir, `${key}.mp3`)

    // 优先命中本地缓存，更新 mtime 维护 LRU 顺序
    try {
      const buf = fs.readFileSync(cachedPath)
      if (buf && buf.length >= 128) {
        try {
          const now = new Date()
          fs.utimesSync(cachedPath, now, now)
        } catch {
          /* ignore */
        }
        return { buffer: buf, contentType: 'audio/mpeg', engine: 'cache', key, accent, rate }
      }
    } catch {
      /* cache miss */
    }

    // 同一音频并发请求去重，避免重复拉起子进程
    if (inflight.has(key)) {
      return inflight.get(key)
    }

    const generation = inflight
    const task = (async () => {
      if (resolvedEdgeBin) {
        const tmpPath = `${cachedPath}.${randomUUID()}.tmp`
        activeTempFiles.add(tmpPath)
        try {
          const res = await synthesizeWithEdgeTts({
            text, accent, rate, tmpPath, edgeBin: resolvedEdgeBin,
            publish(file) {
              // 已清理的旧请求仍可交付本次音频，但不能重新填充缓存。
              if (generation !== inflight) return
              fs.renameSync(file, cachedPath)
              pruneCacheDir(cacheDir)
            },
          })
          return { ...res, key, accent, rate }
        } catch {
          // execFile 的错误消息含参数和 stderr，可能有完整朗读文本。
          console.warn('[english-gym] edge-tts failed, falling back to local say')
        } finally {
          activeTempFiles.delete(tmpPath)
        }
      }
      try {
        const fallback = await synthesizeWithMacSay({
          text,
          accent,
          rate,
          sayBin: resolvedSayBin,
          afconvertBin: resolvedAfconvertBin,
        })
        return { ...fallback, key, accent, rate }
      } catch {
        throw new HttpError(503, '语音合成暂不可用，请检查网络或系统语音后重试')
      }
    })()

    generation.set(key, task)
    try {
      return await task
    } finally {
      generation.delete(key)
    }
  }

  function getCacheStats() {
    try {
      const names = fs.readdirSync(cacheDir).filter((n) => n.endsWith('.mp3'))
      let bytes = 0
      for (const name of names) {
        try {
          bytes += fs.statSync(path.join(cacheDir, name)).size
        } catch {
          /* ignore */
        }
      }
      return { files: names.length, bytes }
    } catch {
      return { files: 0, bytes: 0 }
    }
  }

  function clearCache() {
    inflight = new Map()
    let removedFiles = 0
    let removedBytes = 0
    try {
      const names = fs.readdirSync(cacheDir).filter((n) => n.endsWith('.mp3') || n.endsWith('.tmp'))
      for (const name of names) {
        const full = path.join(cacheDir, name)
        if (activeTempFiles.has(full)) continue
        try {
          const st = fs.statSync(full)
          fs.unlinkSync(full)
          if (name.endsWith('.mp3')) {
            removedFiles += 1
            removedBytes += st.size
          }
        } catch {
          /* ignore */
        }
      }
    } catch {
      /* ignore */
    }
    return { ok: true, removedFiles, removedBytes }
  }

  return { synthesize, getCacheStats, clearCache, cacheDir }
}
