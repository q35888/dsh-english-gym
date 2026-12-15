import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import test from 'node:test'
import { createTtsService, sanitizeTtsText } from '#features/tts/ttsService.js'
import { createTtsRoutes } from '#host/routes/ttsRoutes.js'

// 真子进程、临时存储；不启动宿主，不访问网络、系统声音或用户学习记录。
function fixture(t, { fail = false } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'eg-tts-contract-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const bin = path.join(dir, 'voice-fixture.cjs')
  const invocations = path.join(dir, 'calls')
  fs.writeFileSync(bin, `#!${process.execPath}\nconst fs = require('node:fs');
fs.appendFileSync(${JSON.stringify(invocations)}, 'x');
if (${fail}) { process.stderr.write('synthetic provider diagnostic'); process.exit(1); }
const args = process.argv.slice(2);
fs.writeFileSync(args[args.indexOf('--write-media') + 1], Buffer.alloc(256, 1));`, { mode: 0o700 })
  const prefs = { ttsEnabled: true }
  const tts = createTtsService({ dir, getSettings: () => prefs, edgeTtsBin: bin, sayBin: fail ? bin : '' })
  return { tts, prefs, calls: () => fs.existsSync(invocations) ? fs.statSync(invocations).size : 0 }
}

test('服务静音覆盖冷缓存、热缓存和题目查询', async (t) => {
  const { tts, prefs, calls } = fixture(t)
  await tts.synthesize({ text: 'sample' })
  assert.equal(calls(), 1)
  prefs.ttsEnabled = false
  for (const request of [{ text: 'sample' }, { text: 'different' }, { wordId: 'unknown' }]) {
    await assert.rejects(tts.synthesize(request), { status: 403 })
  }
  assert.equal(calls(), 1)
})

test('合成器日志和公开错误不包含词句或供应商诊断', async (t) => {
  const { tts } = fixture(t, { fail: true })
  const warn = t.mock.method(console, 'warn', () => {})
  const text = 'synthetic lesson marker'
  await assert.rejects(tts.synthesize({ text }), (err) => {
    assert.equal(err.status, 503)
    for (const channel of [err.message, ...warn.mock.calls.flatMap((call) => call.arguments.map(String))]) {
      assert.ok(!channel.includes(text) && !channel.includes('synthetic provider diagnostic'), '诊断信息不应带出子进程消息')
    }
    return true
  })
})

test('超长文本明确拒绝；长度边界按 Unicode 字符而非半个代理对计算', async (t) => {
  const { tts, calls } = fixture(t)
  await assert.rejects(tts.synthesize({ text: 'x'.repeat(1201) }), { status: 413 })
  assert.equal(calls(), 0)
  const withinLimit = 'x'.repeat(1199) + '🙂'
  assert.equal(sanitizeTtsText(withinLimit), withinLimit)
})

test('同一代的相同请求合并；清理先于旧合成完成时不得回填', async (t) => {
  const { tts, calls } = fixture(t)
  const p1 = tts.synthesize({ text: 'first' })
  const p2 = tts.synthesize({ text: 'first' })
  tts.clearCache()
  const [r1, r2] = await Promise.all([p1, p2])
  assert.equal(r1.engine, 'edge-tts')
  assert.deepEqual(r1.buffer, r2.buffer)
  assert.equal(calls(), 1)
  assert.equal(tts.getCacheStats().files, 0)
  assert.deepEqual(fs.readdirSync(tts.cacheDir), [])
})

test('清理后的重复点播使用新一代缓存', async (t) => {
  const { tts, calls } = fixture(t)
  const older = tts.synthesize({ text: 'sample' })
  tts.clearCache()
  const fresh = tts.synthesize({ text: 'sample' })
  await Promise.all([older, fresh])
  assert.equal(calls(), 2)
  assert.equal((await tts.synthesize({ text: 'sample' })).engine, 'cache')
  assert.equal(tts.getCacheStats().files, 1)
})

test('朗读响应不另外留在 HTTP 缓存', async (t) => {
  const { tts } = fixture(t)
  const route = createTtsRoutes({ tts }).find((r) => r.path === '/tts')
  const headers = new Map()
  const res = { setHeader: (k, v) => headers.set(k, v), end(payload) { assert.equal(payload.length, 256) } }
  await route.handler({ req: Readable.from(['{"text":"sample"}']), res })
  assert.equal(res.statusCode, 200)
  assert.match(headers.get('cache-control'), /\bno-store\b/)
})
