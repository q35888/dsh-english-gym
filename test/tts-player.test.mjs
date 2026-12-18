import assert from 'node:assert/strict'
import test from 'node:test'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'
import { buildSync } from 'esbuild'

// DSH 在浏览器注入 React；仅在内存载入真实播放器，逐步控制网络和媒体事件。
const source = buildSync({
  entryPoints: [fileURLToPath(new URL('../src/client/core/tts.js', import.meta.url))],
  bundle: true, write: false, format: 'cjs', platform: 'browser', external: ['react'],
}).outputFiles[0].text
const tick = () => new Promise((resolve) => setImmediate(resolve))
const outcome = (task) => Promise.race([task, tick().then(() => 'pending')])

function setup({ fail, hold } = {}) {
  const requests = [], plays = []
  const mod = { exports: {} }
  const fetch = async (_, { body, signal }) => {
    const { text } = JSON.parse(body)
    requests.push({ text, signal })
    if (text === hold) {
      return new Promise((_, reject) => signal.addEventListener('abort', () => reject(signal.reason), { once: true }))
    }
    if (text === fail) return { ok: false, json: async () => ({ error: `无法生成 ${text}` }) }
    return { ok: true, blob: async () => ({ text, size: 128 }) }
  }
  class Audio {
    play() {
      this.paused = false
      const start = Promise.withResolvers()
      plays.push({ audio: this, text: this.src, start })
      return start.promise
    }
    pause() { this.paused = true }
    removeAttribute(name) {
      this.removedAttrs = [...(this.removedAttrs || []), name]
      if (name === 'src') this.src = ''
    }
  }
  vm.runInNewContext(source, {
    module: mod, require: (name) => { assert.equal(name, 'react'); return {} },
    URL: { createObjectURL: (blob) => blob.text, revokeObjectURL() {} },
    fetch, Audio, AbortController, setTimeout: (fn, ms) => setTimeout(fn, ms).unref(),
  })
  return { player: mod.exports, plays, requests }
}

for (const kind of ['single', 'sequence']) {
  test(`stop settles active ${kind} playback without waiting for another media event`, async () => {
    const { player, plays } = setup()
    const task = kind === 'single'
      ? player.playTts({ key: 'read', text: 'one' })
      : player.playTtsSequence({ key: 'read', items: ['one', 'two'] })
    await tick()
    plays[0].start.resolve()
    await tick()
    player.stopTts()
    assert.equal(plays[0].audio.paused, true)
    assert.equal(await outcome(task), false)
    assert.equal(player.getTtsState().status, 'idle')
    assert.equal(plays.length, 1)
  })
}

for (const late of ['resolve', 'reject']) {
  test(`late ${late} of replaced play cannot stop or detach its successor`, async () => {
    const { player, plays } = setup()
    const a = player.playTts({ key: 'A', text: 'A' })
    await tick()
    const b = player.playTts({ key: 'B', text: 'B' })
    await tick()
    const current = plays[1].audio
    plays[1].start.resolve()
    plays[0].start[late](new Error('old play interrupted'))
    await tick()
    assert.equal(current.paused, false, 'new clip must still be playing')
    assert.equal(typeof current.onended, 'function', 'new clip must still receive ended events')
    current.onended()
    assert.equal(await outcome(b), true)
    assert.equal(await outcome(a), false)
    assert.equal(player.getTtsState().status, 'idle')
  })
}

test('article stops at prefetch failure instead of silently skipping a paragraph', async () => {
  const { player, plays, requests } = setup({ fail: 'two' })
  const task = player.playTtsSequence({ key: 'article', items: ['one', 'two', 'three'] })
  await tick()
  assert.deepEqual(requests.map((r) => r.text), ['one', 'two'])
  plays[0].start.resolve()
  await tick()
  assert.equal(player.getTtsState().status, 'playing', 'do not interrupt a good first paragraph')
  plays[0].audio.onended()
  await tick()
  assert.deepEqual(plays.map((p) => p.text), ['one'])
  assert.deepEqual(requests.map((r) => r.text), ['one', 'two'])
  assert.equal(await outcome(task), false)
  assert.equal(player.getTtsState().status, 'error')
  assert.match(player.getTtsState().error, /无法生成 two/)
})

test('an unsolicited media AbortError is a playback error, not an app cancellation', async () => {
  const { player, plays } = setup()
  const task = player.playTts({ key: 'read', text: 'one' })
  await tick()
  plays[0].start.reject(new DOMException('media interrupted', 'AbortError'))
  assert.equal(await outcome(task), false)
  assert.equal(player.getTtsState().status, 'error')
})

test('article cancels the outstanding prefetch if the current clip cannot play', async () => {
  const { player, plays, requests } = setup({ hold: 'two' })
  const task = player.playTtsSequence({ key: 'article', items: ['one', 'two'] })
  await tick()
  plays[0].start.reject(new Error('speaker unavailable'))
  assert.equal(await outcome(task), false)
  assert.equal(requests[1].signal.aborted, true)
  assert.match(player.getTtsState().error, /speaker unavailable/)
})

test('shows playing only after the media element has started', async () => {
  const { player, plays } = setup()
  const task = player.playTts({ key: 'read', text: 'one' })
  await tick()
  assert.equal(player.getTtsState().status, 'loading')
  plays[0].start.resolve()
  await tick()
  assert.equal(player.getTtsState().status, 'playing')
  plays[0].audio.onended()
  assert.equal(await outcome(task), true)
})

test('successful article plays every paragraph once and in order', async () => {
  const { player, plays } = setup()
  const items = ['one', 'two', 'three']
  const task = player.playTtsSequence({ key: 'article', items })
  for (let i = 0; i < items.length; i++) {
    await tick()
    assert.equal(plays.length, i + 1)
    assert.equal(plays[i].text, items[i])
    plays[i].start.resolve()
    await tick()
    plays[i].audio.onended()
  }
  assert.equal(await outcome(task), true)
  assert.equal(player.getTtsState().status, 'idle')
})

test('autoplay NotAllowedError maps to clear Chinese guidance and releases media src', async () => {
  const { player, plays } = setup()
  const task = player.playTts({ key: 'auto', text: 'hello' })
  await tick()
  const err = new Error("play() failed because the user didn't interact with the document first")
  err.name = 'NotAllowedError'
  plays[0].start.reject(err)
  assert.equal(await outcome(task), false)
  assert.equal(player.getTtsState().status, 'error')
  assert.match(player.getTtsState().error, /自动播放/)
  assert.ok(plays[0].audio.removedAttrs.includes('src'))
})

test('completed playback releases media element src', async () => {
  const { player, plays } = setup()
  const task = player.playTts({ key: 'done', text: 'world' })
  await tick()
  plays[0].start.resolve()
  await tick()
  plays[0].audio.onended()
  assert.equal(await outcome(task), true)
  assert.ok(plays[0].audio.removedAttrs.includes('src'))
})
