import React from 'react'
import { formatMeaning, formatPos } from '#client/core/text.js'
import { SpeakButton } from '#client/components/SpeakButton.jsx'
import { WordPhoneticRow } from './WordPhoneticRow.jsx'
import { WordExampleBlock } from './WordExampleBlock.jsx'
import { WordMorphemeBlock } from './WordMorphemeBlock.jsx'

export function WordStudyCard({ item, lesson, phoneticMode, onCycle, onLayoutChange }) {
  const { reference, uk, us, phonetic, example, exampleZh } = lesson.info
  const doubles = [...new Set(reference.toLowerCase().match(/([a-z])\1/g) || [])]
  return (
    <div className="eg-word-stage eg-study-card">
      <div className="eg-study-title">
        <strong lang="en">{reference}</strong>
        <SpeakButton speakKey={'word-listen-' + item.id} text={reference} variant="icon" title="朗读单词" ariaLabel="朗读单词" />
      </div>
      <WordPhoneticRow uk={uk} us={us} phonetic={phonetic} word={reference} phoneticMode={phoneticMode} onCyclePhoneticMode={onCycle} />
      <div className="eg-study-meaning">
        {item.pos ? <span>{formatPos(item.pos)}</span> : null}
        {formatMeaning(item.zh)}
      </div>
      {doubles.length > 0 ? <div className="eg-study-spelling">注意双写 <b>{doubles.join(' · ')}</b></div> : null}
      <WordExampleBlock itemId={item.id} example={example} exampleZh={exampleZh} word={reference} highlight />
      <WordMorphemeBlock word={reference} meaning={item.zh} pos={item.pos} bankId={item.bankId}
        initialBreakdown={lesson.info.breakdown} onToggleLayout={onLayoutChange} />
    </div>
  )
}

export function WordLessonActions({ lesson, item, primaryRef, busy, start, submit, hint, restudy, incomplete }) {
  const card = lesson.phase === 'card'
  const progressive = item.learningMode === 'progressive'
  const label = card ? (progressive ? '开始补写' : '开始默写') : incomplete ? '提示' : '继续'
  const advance = card ? () => start() : incomplete ? hint : submit
  return (
    <div className="eg-word-foot eg-lesson-foot">
      <button ref={primaryRef} className="eg-btn primary" onClick={advance} disabled={busy} aria-keyshortcuts="Enter">
        {label} <kbd aria-hidden="true">↵</kbd>
      </button>
      {card && progressive ? <button className="eg-btn" onClick={() => start(true)} disabled={busy}>直接默写</button> : null}
      {!card ? <button className="eg-btn" onClick={restudy} disabled={busy}>再看一遍</button> : null}
    </div>
  )
}
