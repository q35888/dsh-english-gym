import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createSettingsService, normalizeSettings } from '#features/settings/settingsService.js'
import { closeDb } from '#core/store.js'
import { savePendingWord } from '#features/word/wordRepo.js'
import { createTtsService, buildTtsCacheKey } from '#features/tts/ttsService.js'
import { wordListenTarget, playWordAnswer } from '#client/features/word/wordSpeech.js'

const good = { correct: true, reference: 'park', example: 'We can meet at the park after work.' }
const prefs = { ttsEnabled: true, ttsAutoWord: 'before', ttsWordContent: 'word', ttsOnCorrect: true }
const texts = async (result, patch, revealed = false) => {
  const out = []
  await playWordAnswer('A', result, revealed, { ...prefs, ...patch }, async (r) => { out.push(r.text); return true }, () => true)
  return out
}

test('entry and manual listening use a question id until disclosure', () => {
  assert.deepEqual(wordListenTarget('A', null, 'sentence'), { key: 'word-listen-A', wordId: 'A', content: 'sentence' })
  assert.equal(wordListenTarget('A', good, 'word').text, 'park')
  assert.equal(wordListenTarget('A', good, 'sentence').text, good.example)
})

test('correct answer is independent of entry listening and visual confetti', async () => {
  assert.deepEqual(await texts(good, { confetti: false }), [good.example])
  assert.deepEqual(await texts(good, { ttsOnCorrect: false }), [])
  assert.deepEqual(await texts(good, { ttsAutoWord: 'off' }), [good.example])
  assert.deepEqual(await texts(good, { ttsEnabled: false }), [])
  assert.deepEqual(await texts({ ...good, correct: false }, {}), [])
  assert.deepEqual(await texts({ ...good, correct: false }, {}, true), [])
  assert.deepEqual(await texts({ ...good, example: '  ' }, {}), [])
})

test('answer listening deduplicates sentences and falls back to the word only for follow-along', async () => {
  const after = { ttsAutoWord: 'after' }
  assert.deepEqual(await texts(good, after), [good.example, 'park'])
  assert.deepEqual(await texts(good, { ...after, ttsOnCorrect: false }), ['park'])
  assert.deepEqual(await texts(good, { ...after, ttsWordContent: 'sentence' }), [good.example])
  assert.deepEqual(await texts({ ...good, example: '' }, { ...after, ttsWordContent: 'sentence' }), ['park'])
  assert.deepEqual(await texts({ ...good, correct: false }, after, true), ['park'])
  assert.deepEqual(await texts({ ...good, correct: false }, after), [])
})

test('next question invalidates the queued word even when the old sentence finishes late', async () => {
  for (const reason of ['changed', 'stopped', 'stale']) {
    const calls = []
    let id = reason === 'stale' ? 'B' : 'A'
    const clip = Promise.withResolvers()
    const task = playWordAnswer('A', good, false, { ...prefs, ttsAutoWord: 'after' }, (r) => {
      calls.push(r.text)
      return clip.promise
    }, () => id === 'A')
    if (reason === 'changed') id = 'B'
    clip.resolve(reason !== 'stopped')
    await task
    assert.deepEqual(calls, reason === 'stale' ? [] : [good.example])
  }
})

test('pending question resolves full example and falls back to the word for an empty example', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'eg-pending-speech-'))
  try {
    const tts = createTtsService({ dir, edgeTtsBin: '', sayBin: '' })
    fs.mkdirSync(tts.cacheDir, { recursive: true })
    const key = text => buildTtsCacheKey(text, 'us', 'normal')
    for (const text of [good.reference, good.example]) {
      fs.writeFileSync(path.join(tts.cacheDir, key(text) + '.mp3'), Buffer.alloc(256))
    }
    savePendingWord(dir, 'A', { en: good.reference, example: good.example })
    savePendingWord(dir, 'B', { en: good.reference, example: ' ' })
    assert.equal((await tts.synthesize({ wordId: 'A', content: 'sentence' })).key, key(good.example))
    assert.equal((await tts.synthesize({ wordId: 'A' })).key, key(good.reference))
    assert.equal((await tts.synthesize({ wordId: 'B', content: 'sentence' })).key, key(good.reference))
  } finally {
    closeDb(dir)
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('independent speech preferences survive reopening; old opt-outs stay silent', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'eg-word-speech-'))
  try {
    assert.equal(normalizeSettings({ttsAutoWord:'off'}).ttsOnCorrect, false)
    assert.equal(normalizeSettings({}).ttsOnCorrect, true)
    assert.equal(normalizeSettings({ttsWordContent:'wrong'}).ttsWordContent, 'word')
    const service = createSettingsService({ dir })
    service.update({ ttsWordContent: 'sentence', ttsOnCorrect: false, ttsAutoWord: 'before' })
    service.update({ ttsWordContent: 'invalid', ttsOnCorrect: 'yes' })
    closeDb(dir)
    const { settings } = createSettingsService({ dir }).get()
    assert.equal(settings.ttsWordContent, 'sentence')
    assert.equal(settings.ttsOnCorrect, false)
    assert.equal(settings.ttsAutoWord, 'before')
  } finally {
    closeDb(dir)
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
