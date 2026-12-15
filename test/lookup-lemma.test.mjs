import assert from 'node:assert/strict'
import { test } from 'node:test'
import { generateLemmaCandidates, normalizeLookupQuery } from '#features/lookup/lookupLemma.js'

test('normalizeLookupQuery classifies words, phrases, and rejects non-English or oversized inputs', () => {
  assert.equal(normalizeLookupQuery('').kind, 'empty')
  assert.equal(normalizeLookupQuery('   ').kind, 'empty')
  assert.equal(normalizeLookupQuery('12345').kind, 'invalid')
  assert.equal(normalizeLookupQuery('你好世界').kind, 'invalid')
  assert.equal(normalizeLookupQuery('!!!').kind, 'invalid')

  const single = normalizeLookupQuery('  “Retried”,  ')
  assert.equal(single.kind, 'word')
  assert.equal(single.query, 'Retried')
  assert.equal(single.key, 'retried')
  assert.equal(single.wordCount, 1)

  const hyphen = normalizeLookupQuery('(well-being)!')
  assert.equal(hyphen.kind, 'word')
  assert.equal(hyphen.query, 'well-being')
  assert.equal(hyphen.key, 'well-being')

  const contraction = normalizeLookupQuery('don’t.')
  assert.equal(contraction.kind, 'word')
  assert.equal(contraction.query, "don't")
  assert.equal(contraction.key, "don't")

  const phrase = normalizeLookupQuery('  "take   for   granted." ')
  assert.equal(phrase.kind, 'phrase')
  assert.equal(phrase.query, 'take for granted')
  assert.equal(phrase.key, 'take for granted')
  assert.equal(phrase.wordCount, 3)

  const tooManyWords = normalizeLookupQuery('one two three four five six seven eight nine ten eleven')
  assert.equal(tooManyWords.kind, 'invalid')
})

test('generateLemmaCandidates produces ordered inflection and derivational lemmas without repeating input', () => {
  const cases = [
    ['absorbed', 'absorb'],
    ['absorbing', 'absorb'],
    ['retried', 'retry'],
    ['studies', 'study'],
    ['boxes', 'box'],
    ['matters', 'matter'],
    ['leaves', 'leaf'],
    ['knives', 'knife'],
    ['running', 'run'],
    ['stopped', 'stop'],
    ['created', 'create'],
    ['lying', 'lie'],
    ['panicking', 'panic'],
    ['happier', 'happy'],
    ['easiest', 'easy'],
    ['bigger', 'big'],
    ['largest', 'large'],
    ['quickly', 'quick'],
    ['happily', 'happy'],
    ['basically', 'basic'],
    ['gently', 'gentle'],
    ['simply', 'simple'],
    ['went', 'go'],
    ['children', 'child'],
    ['better', 'good'],
    ['wrote', 'write'],
    ['mice', 'mouse'],
    ['analyses', 'analysis'],
  ]

  for (const [input, expected] of cases) {
    const cands = generateLemmaCandidates(input)
    assert.equal(cands.includes(input), false, `${input} candidates should not include itself`)
    assert.ok(cands.includes(expected), `expected "${input}" -> "${expected}", got ${JSON.stringify(cands)}`)
  }

  assert.deepEqual(generateLemmaCandidates(''), [])
  assert.deepEqual(generateLemmaCandidates('a'), [])
})
