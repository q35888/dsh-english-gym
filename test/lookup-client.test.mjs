import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  computeLookupPosition,
  extractSentenceAround,
  extractSentenceFromBlock,
  isAltClickBlocked,
  isSelectionBlocked,
  normalizePickedText,
  validatePickedLookup,
} from '#client/features/lookup/lookupText.js'

test('normalizePickedText and validatePickedLookup classify words and phrases and reject non-English or oversized text', () => {
  assert.equal(normalizePickedText('  “take-for-granted.”  '), 'take-for-granted')
  assert.deepEqual(validatePickedLookup('  retried, '), { text: 'retried', kind: 'word' })
  assert.deepEqual(validatePickedLookup('take for granted.'), { text: 'take for granted', kind: 'phrase' })
  assert.equal(validatePickedLookup('中文查词123'), null)
  assert.equal(validatePickedLookup('   ...   '), null)
  assert.equal(
    validatePickedLookup('one two three four five six seven eight nine ten eleven'),
    null,
  )
})

test('extractSentenceFromBlock isolates the sentence containing the cursor offset and respects abbreviations and decimals', () => {
  const para =
    'Dr. Smith released v3.5 yesterday. Engineers often take stability for granted when traffic is low! Then outages happen.'
  const idx = para.indexOf('stability')
  const sent = extractSentenceFromBlock(para, idx)
  assert.equal(sent, 'Engineers often take stability for granted when traffic is low!')

  const firstIdx = para.indexOf('v3.5')
  assert.equal(extractSentenceFromBlock(para, firstIdx), 'Dr. Smith released v3.5 yesterday.')

  const lastIdx = para.indexOf('outages')
  assert.equal(extractSentenceFromBlock(para, lastIdx), 'Then outages happen.')
})

test('isAltClickBlocked and isSelectionBlocked guard editable inputs and popover itself while allowing report marks', () => {
  const makeEl = (selectorMatch = '', editable = false) => ({
    nodeType: 1,
    tagName: editable ? 'INPUT' : 'SPAN',
    isContentEditable: editable,
    closest(sel) {
      if (editable && sel.includes('[contenteditable')) return this
      if (sel.includes('.eg-rword, .eg-rsent') && selectorMatch === 'mark') return this
      if (sel.includes('.eg-lpop') && selectorMatch === 'pop') return this
      if (sel.includes('button') && selectorMatch === 'btn') return this
      return null
    },
  })
  const rootEl = {
    contains(el) {
      return Boolean(el && el !== 'outside')
    },
  }

  assert.equal(isAltClickBlocked(makeEl('', true), rootEl), true)
  assert.equal(isAltClickBlocked(makeEl('pop'), rootEl), true)
  assert.equal(isAltClickBlocked(makeEl('btn'), rootEl), true)
  assert.equal(isAltClickBlocked('outside', rootEl), true)
  assert.equal(isAltClickBlocked(makeEl('mark'), rootEl), false)
  assert.equal(isAltClickBlocked(makeEl('plain'), rootEl), false)

  const selInsideInput = { anchorNode: makeEl('', true), focusNode: makeEl('', true) }
  const selInsidePop = { anchorNode: makeEl('pop'), focusNode: makeEl('pop') }
  const selInsideBody = { anchorNode: makeEl('plain'), focusNode: makeEl('plain') }
  assert.equal(isSelectionBlocked(selInsideInput, rootEl), true)
  assert.equal(isSelectionBlocked(selInsidePop, rootEl), true)
  assert.equal(isSelectionBlocked(selInsideBody, rootEl), false)
})

test('extractSentenceAround skips nested button text and maps exact node offset', () => {
  const textNode = { nodeType: 3, nodeValue: 'Teams often take latency for granted.' }
  const matchAny = (sel, targets) =>
    String(sel)
      .split(',')
      .some((part) => targets.includes(part.trim()))
  const btnNode = {
    nodeType: 1,
    tagName: 'BUTTON',
    matches: (sel) => matchAny(sel, ['button', '.eg-rgist-btn']),
    childNodes: [{ nodeType: 3, nodeValue: '段意' }],
  }
  const pNode = {
    nodeType: 1,
    tagName: 'P',
    matches: (sel) => matchAny(sel, ['p', '.eg-rp']),
    closest: (sel) => (matchAny(sel, ['p', '.eg-rp']) ? pNode : null),
    parentElement: null,
    childNodes: [textNode, btnNode],
  }
  textNode.parentElement = pNode
  const rootEl = { contains: (el) => el === pNode }

  const sent = extractSentenceAround(textNode, 14, rootEl)
  assert.equal(sent, 'Teams often take latency for granted.')
})

test('computeLookupPosition keeps the popover inside panel body bounds and flips above when space below is tight', () => {
  const panelRect = { left: 100, top: 50, right: 560, bottom: 550, width: 460, height: 500 }
  const bodyRect = { left: 100, top: 96, right: 560, bottom: 550, width: 460, height: 454 }

  const mid = computeLookupPosition({
    anchorRect: { left: 260, right: 320, top: 200, bottom: 220, width: 60, height: 20 },
    panelRect,
    bodyRect,
    popWidth: 260,
    popHeight: 120,
  })
  assert.equal(mid.placement, 'below')
  assert.ok(mid.left >= 8 && mid.left + mid.width <= 452)
  assert.ok(mid.top >= 54 && mid.top + 120 <= 492)
  assert.ok(mid.arrowX >= 14 && mid.arrowX <= mid.width - 14)

  const low = computeLookupPosition({
    anchorRect: { left: 260, right: 320, top: 470, bottom: 490, width: 60, height: 20 },
    panelRect,
    bodyRect,
    popWidth: 260,
    popHeight: 120,
  })
  assert.equal(low.placement, 'above')
  assert.ok(low.top >= 54 && low.top + 120 <= 492)

  const leftEdge = computeLookupPosition({
    anchorRect: { left: 104, right: 140, top: 180, bottom: 200, width: 36, height: 20 },
    panelRect,
    bodyRect,
    popWidth: 260,
    popHeight: 120,
  })
  assert.equal(leftEdge.left, 8)
  assert.ok(leftEdge.arrowX >= 14 && leftEdge.arrowX <= leftEdge.width - 14)
})
