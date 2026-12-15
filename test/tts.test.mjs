import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { EventEmitter } from 'node:events'
import test from 'node:test'
import { createSettingsService, normalizeSettings } from '#features/settings/settingsService.js'
import { buildTtsCacheKey, createTtsService, sanitizeTtsText } from '#features/tts/ttsService.js'
import { savePendingWord } from '#features/word/wordRepo.js'
import { closeDb } from '#core/store.js'
import { createEnglishGym } from '#host/plugin.js'

function makeTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'eg-tts-test-'))
}

function mockRequest(method, url, bodyObj = null) {
  const req = new EventEmitter()
  req.method = method
  req.url = url
  req.headers = { host: '127.0.0.1:54887' }
  process.nextTick(() => {
    if (bodyObj !== null) {
      req.emit('data', Buffer.from(JSON.stringify(bodyObj), 'utf8'))
    }
    req.emit('end')
  })
  return req
}

function mockResponse() {
  const headers = {}
  let chunks = []
  let resolved = null
  const done = new Promise((r) => {
    resolved = r
  })
  const res = {
    statusCode: 200,
    setHeader(k, v) {
      headers[String(k).toLowerCase()] = v
    },
    end(payload) {
      if (payload) chunks.push(Buffer.isBuffer(payload) ? payload : Buffer.from(String(payload)))
      resolved({ statusCode: res.statusCode, headers, body: Buffer.concat(chunks) })
    },
  }
  return { res, done }
}

test('settings normalization & persistence for TTS options', () => {
  const dir = makeTempDir()
  try {
    const def = normalizeSettings({})
    assert.equal(def.ttsEnabled, true)
    assert.equal(def.ttsAccent, 'us')
    assert.equal(def.ttsRate, 'normal')
    assert.equal(def.ttsAutoWord, 'after')

    const bad = normalizeSettings({ ttsAccent: 'jp', ttsRate: 'turbo', ttsAutoWord: 'always', ttsEnabled: false })
    assert.equal(bad.ttsEnabled, false)
    assert.equal(bad.ttsAccent, 'us')
    assert.equal(bad.ttsRate, 'normal')
    assert.equal(bad.ttsAutoWord, 'after')

    const svc = createSettingsService({ dir, conf: { level: 'B1' } })
    const updated = svc.update({ ttsEnabled: false, ttsAccent: 'uk', ttsRate: 'slow', ttsAutoWord: 'before' })
    assert.equal(updated.settings.ttsEnabled, false)
    assert.equal(updated.settings.ttsAccent, 'uk')
    assert.equal(updated.settings.ttsRate, 'slow')
    assert.equal(updated.settings.ttsAutoWord, 'before')
    assert.equal(updated.ttsAccents.length, 2)
    assert.equal(updated.ttsRates.length, 3)
    assert.equal(updated.ttsAutoModes.length, 3)
  } finally {
    closeDb(dir)
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('sanitizeTtsText strips stress markers and preserves plain speech', () => {
  assert.equal(sanitizeTtsText('Let us **walk through** this `together`.'), 'Let us walk through this together.')
  assert.equal(sanitizeTtsText('   '), '')
  assert.notEqual(buildTtsCacheKey('mold', 'us', 'normal'), buildTtsCacheKey('mold', 'uk', 'normal'))
  assert.notEqual(buildTtsCacheKey('mold', 'us', 'normal'), buildTtsCacheKey('mold', 'us', 'slow'))
})

test('ttsService synthesizes via edge-tts, caches to disk, supports wordId dictation, and falls back to macOS say', async () => {
  const dir = makeTempDir()
  try {
    const tts = createTtsService({ dir, getSettings: () => ({ ttsAccent: 'us', ttsRate: 'normal' }) })

    // 1. 首次合成走 edge-tts
    const first = await tts.synthesize({ text: '**accommodate**', accent: 'us', rate: 'normal' })
    assert.equal(first.engine, 'edge-tts')
    assert.equal(first.contentType, 'audio/mpeg')
    assert.ok(first.buffer.length > 500)

    // 2. 二次同文本直接命中磁盘缓存
    const second = await tts.synthesize({ text: 'accommodate', accent: 'us', rate: 'normal' })
    assert.equal(second.engine, 'cache')
    assert.equal(second.buffer.length, first.buffer.length)

    // 3. 听写模式：通过 wordId 读取 pending_items 而不暴露原文
    savePendingWord(dir, 'test-word-id', { en: 'accommodate', zh: '容纳' })
    const byId = await tts.synthesize({ wordId: 'test-word-id', accent: 'us', rate: 'normal' })
    assert.equal(byId.engine, 'cache')

    await assert.rejects(() => tts.synthesize({ wordId: 'non-existent-id' }), (err) => err && err.status === 404)

    // 4. 缓存统计与清空
    const stats = tts.getCacheStats()
    assert.equal(stats.files, 1)
    assert.ok(stats.bytes > 500)
    const cleared = tts.clearCache()
    assert.equal(cleared.removedFiles, 1)
    assert.equal(tts.getCacheStats().files, 0)

    // 5. edge-tts 不可用时自动降级到 macOS say
    const fallbackTts = createTtsService({
      dir,
      getSettings: () => ({ ttsAccent: 'uk', ttsRate: 'slow' }),
      edgeTtsBin: '/nonexistent/edge-tts-bin',
    })
    const fb = await fallbackTts.synthesize({ text: 'hello' })
    assert.equal(fb.engine, 'macos-say')
    assert.equal(fb.contentType, 'audio/mp4')
    assert.ok(fb.buffer.length > 500)
  } finally {
    closeDb(dir)
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('HTTP router exposes /tts, /tts/cache, /tts/cache/clear and /state tts block', async () => {
  const dir = makeTempDir()
  const gym = createEnglishGym(null, { dataDir: dir, level: 'B1' })
  const fakePeer = { authenticated: true }
  try {
    // GET /state 包含 tts 默认配置
    {
      const { res, done } = mockResponse()
      await gym.route.handler(mockRequest('GET', '/api/english-gym/state'), res, fakePeer)
      const out = await done
      assert.equal(out.statusCode, 200)
      const json = JSON.parse(out.body.toString('utf8'))
      assert.deepEqual(json.tts, { enabled: true, accent: 'us', rate: 'normal', autoWord: 'after', wordContent: 'word', onCorrect: true })
    }

    // POST /tts 返回音频二进制与响应头
    {
      const { res, done } = mockResponse()
      await gym.route.handler(
        mockRequest('POST', '/api/english-gym/tts', { text: 'mold', accent: 'uk', rate: 'normal' }),
        res,
        fakePeer,
      )
      const out = await done
      assert.equal(out.statusCode, 200)
      assert.equal(out.headers['content-type'], 'audio/mpeg')
      assert.equal(out.headers['x-tts-accent'], 'uk')
      assert.ok(out.body.length > 500)
    }

    // GET /tts/cache -> 1 条
    {
      const { res, done } = mockResponse()
      await gym.route.handler(mockRequest('GET', '/api/english-gym/tts/cache'), res, fakePeer)
      const out = await done
      assert.equal(out.statusCode, 200)
      const json = JSON.parse(out.body.toString('utf8'))
      assert.equal(json.files, 1)
    }

    // POST /tts/cache/clear -> 清空
    {
      const { res, done } = mockResponse()
      await gym.route.handler(mockRequest('POST', '/api/english-gym/tts/cache/clear', {}), res, fakePeer)
      const out = await done
      assert.equal(out.statusCode, 200)
      const json = JSON.parse(out.body.toString('utf8'))
      assert.equal(json.removedFiles, 1)
    }
  } finally {
    gym.close()
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
