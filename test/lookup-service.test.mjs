import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { closeDb } from '#core/db.js'
import { createLookupService } from '#features/lookup/lookupService.js'
import { createWordService } from '#features/word/wordService.js'
import { getAllWordMemory } from '#features/word/wordRepo.js'
import { createLookupRoutes } from '#host/routes/lookupRoutes.js'

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix))
}

function makeFakeLlmCtx(replyJson) {
  const stats = { calls: 0, lastMessages: null, lastOpts: null }
  const llm = {
    async *stream(opts) {
      stats.calls += 1
      stats.lastOpts = opts
      stats.lastMessages = opts.messages
      yield { type: 'text-delta', text: typeof replyJson === 'function' ? replyJson(opts) : replyJson }
      yield { type: 'finish', reason: { kind: 'stop' } }
    },
  }
  const ctx = {
    get(name) {
      if (name === 'llm') return llm
      return null
    },
  }
  return { ctx, stats }
}

test('lookupLocal finds exact entries, lemmatized forms, and custom bank overrides without side effects', () => {
  const dir = makeTempDir('eg-lookup-local-')
  try {
    const wordSvc = createWordService({ dir })
    const lookupSvc = createLookupService({ dir })
    const imported = wordSvc.importBank({
      name: '自定义测试词库',
      content: 'absorb,自定义吸收释义\nserendipity,意外发现珍奇事物的运气\n',
    })
    assert.equal(imported.ok, true)
    const customBankId = imported.body.bank.id

    // 1. 精确命中内置词库
    const exact = lookupSvc.lookupLocal({ text: 'abandon' })
    assert.equal(exact.found, true)
    assert.equal(exact.kind, 'word')
    assert.equal(exact.matchedWord, 'abandon')
    assert.equal(exact.lemmaFrom, '')
    assert.ok(exact.meaning.length > 0)
    assert.ok(exact.uk || exact.us || exact.phonetic)
    assert.equal(exact.needsContext, false)

    // 2. 词形还原命中内置词库
    const inflected = lookupSvc.lookupLocal({ text: 'absorbed' })
    assert.equal(inflected.found, true)
    assert.equal(inflected.matchedWord, 'absorb')
    assert.equal(inflected.lemmaFrom, 'absorb')
    assert.ok(inflected.meaning.includes('吸收'))
    assert.ok(inflected.uk || inflected.us)
    assert.equal(inflected.needsContext, false)

    const irr = lookupSvc.lookupLocal({ text: 'went' })
    assert.equal(irr.found, true)
    assert.equal(irr.matchedWord, 'go')
    assert.equal(irr.lemmaFrom, 'go')

    // 3. 自定义词库覆写优先
    const overridden = lookupSvc.lookupLocal({ text: 'absorbing', bankId: customBankId })
    assert.equal(overridden.found, true)
    assert.equal(overridden.matchedWord, 'absorb')
    assert.equal(overridden.lemmaFrom, 'absorb')
    assert.equal(overridden.meaning, '自定义吸收释义')

    // 4. 自定义词库独有词也能命中
    const customOnly = lookupSvc.lookupLocal({ text: 'serendipity', bankId: customBankId })
    assert.equal(customOnly.found, true)
    assert.equal(customOnly.meaning, '意外发现珍奇事物的运气')

    // 5. 未命中本地词库或短语 -> needsContext = true
    const miss = lookupSvc.lookupLocal({ text: 'zxqjvunknownword' })
    assert.equal(miss.found, false)
    assert.equal(miss.kind, 'word')
    assert.equal(miss.needsContext, true)

    const phraseMiss = lookupSvc.lookupLocal({ text: 'take for granted' })
    assert.equal(phraseMiss.found, false)
    assert.equal(phraseMiss.kind, 'phrase')
    assert.equal(phraseMiss.needsContext, true)

    // 6. 纯查询零副作用：不写入 word_memory
    assert.deepEqual(getAllWordMemory(dir), {})
  } finally {
    closeDb(dir)
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('lookupContext queries model with sentence context, sanitizes phonetics, caches hits, and honors AbortSignal', async () => {
  const dir = makeTempDir('eg-lookup-ctx-')
  try {
    const { ctx, stats } = makeFakeLlmCtx(() =>
      JSON.stringify({
        phonetic: 'ˌserənˈdɪpɪtəs',
        uk: '中文脏音标123',
        us: 'ˌserənˈdɪpɪtəs',
        pos: 'adj',
        meaning: '偶然发现的；机缘巧合的',
        contextNote: '常修饰 discovery / moment 等名词，偏书面。',
      }),
    )
    const conf = { getLearningModel: () => ({ provider: 'test', model: 'demo' }), getReasoningEffort: () => 'low' }
    const lookupSvc = createLookupService({ dir, ctx, conf })

    const ac = new AbortController()
    const first = await lookupSvc.lookupContext({
      text: 'serendipitous',
      context: 'A serendipitous discovery changed the project.',
      signal: ac.signal,
    })
    assert.equal(stats.calls, 1)
    const promptText = stats.lastMessages[0].content[0].text
    assert.match(promptText, /serendipitous/)
    assert.match(promptText, /A serendipitous discovery changed the project\./)
    assert.equal(first.found, true)
    assert.equal(first.source, 'ai')
    assert.equal(first.pos, 'adj')
    assert.equal(first.meaning, '偶然发现的；机缘巧合的')
    assert.equal(first.uk, '') // 含汉字和数字的脏音标应被过滤
    assert.equal(first.us, 'ˌserənˈdɪpɪtəs')
    assert.equal(first.contextNote, '常修饰 discovery / moment 等名词，偏书面。')

    // 相同词+语境命中内存缓存，不重复调模型
    const second = await lookupSvc.lookupContext({
      text: 'Serendipitous',
      context: 'A serendipitous discovery changed the project.',
    })
    assert.equal(stats.calls, 1)
    assert.equal(second.meaning, first.meaning)

    // 已中止的 signal 直接抛出 AbortError 且不写缓存
    const aborted = new AbortController()
    aborted.abort()
    await assert.rejects(
      () =>
        lookupSvc.lookupContext({
          text: 'take for granted',
          context: 'Do not take health for granted.',
          signal: aborted.signal,
        }),
      (err) => err && err.name === 'AbortError',
    )
    assert.equal(stats.calls, 1)
  } finally {
    closeDb(dir)
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('createLookupRoutes handles /lookup and /lookup/context and aborts on premature response close', async () => {
  const receivedSignals = []
  const routes = createLookupRoutes({
    lookup: {
      lookupLocal: ({ text }) => ({ query: text, kind: 'word', found: true, matchedWord: text, meaning: '测试' }),
      lookupContext: async ({ text, signal }) => {
        receivedSignals.push(signal)
        return { query: text, kind: 'word', found: true, source: 'ai', meaning: '语境释义' }
      },
    },
  })

  const localRoute = routes.find((r) => r.path === '/lookup')
  const ctxRoute = routes.find((r) => r.path === '/lookup/context')
  assert.ok(localRoute && ctxRoute)

  const makeReqRes = (bodyObj) => {
    const chunks = []
    const req = new EventEmitter()
    const res = new EventEmitter()
    res.writableEnded = false
    res.statusCode = 0
    res.headers = {}
    res.setHeader = (k, v) => {
      res.headers[String(k).toLowerCase()] = v
    }
    res.write = (c) => {
      chunks.push(String(c))
    }
    res.end = (c) => {
      if (c) chunks.push(String(c))
      res.writableEnded = true
    }
    queueMicrotask(() => {
      req.emit('data', Buffer.from(JSON.stringify(bodyObj)))
      req.emit('end')
      req.emit('close')
    })
    return { req, res, json: () => JSON.parse(chunks.join('')) }
  }

  // 1. /lookup 本地秒查
  {
    const { req, res, json } = makeReqRes({ text: 'abandon' })
    await localRoute.handler({ req, res })
    assert.equal(res.statusCode, 200)
    assert.equal(json().meaning, '测试')
  }

  // 2. /lookup/context 正常完成不应因 req/res close 误触发 abort
  {
    const { req, res, json } = makeReqRes({ text: 'abandon' })
    await ctxRoute.handler({ req, res })
    res.emit('close')
    assert.equal(res.statusCode, 200)
    assert.equal(json().meaning, '语境释义')
    assert.equal(receivedSignals[0].aborted, false)
  }

  // 3. 响应未结束就断开应触发 abort
  {
    let resolveWait
    const pending = new Promise((resolve) => {
      resolveWait = resolve
    })
    let abortedSeen = false
    const slowRoute = createLookupRoutes({
      lookup: {
        lookupLocal: () => ({}),
        lookupContext: ({ signal }) =>
          new Promise((_, reject) => {
            signal.addEventListener('abort', () => {
              abortedSeen = true
              const err = new Error('aborted')
              err.name = 'AbortError'
              reject(err)
              resolveWait()
            })
          }),
      },
    }).find((r) => r.path === '/lookup/context')

    const { req, res } = makeReqRes({ text: 'slow' })
    const p = slowRoute.handler({ req, res })
    await new Promise((r) => setTimeout(r, 15))
    res.emit('close')
    await pending
    await p
    assert.equal(abortedSeen, true)
    assert.equal(res.writableEnded, false)
  }
})
