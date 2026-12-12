import React, { useEffect, useRef } from 'react'
import { popElement } from '#client/components/motion.js'
import { WordExampleBlock } from './WordExampleBlock.jsx'
import { WordMorphemeBlock } from './WordMorphemeBlock.jsx'
import { WordPhoneticRow } from './WordPhoneticRow.jsx'
import { FSRS_RATINGS } from './wordSrsFormat.js'

export function WordFeedback({
  res,
  itemId,
  revealed,
  busy,
  rateBusy,
  phoneticMode,
  bankId,
  onLayoutChange,
  onCyclePhoneticMode,
  onRate,
}) {
  const nextBadgeRef = useRef(null)
  const prevScheduleRef = useRef(null)
  const nextReviewText = res && res.srs ? res.srs.nextReviewText || '' : ''
  const rating = res && res.srs ? res.srs.rating : null

  useEffect(() => {
    if (!res || !res.correct || !nextReviewText) {
      prevScheduleRef.current = null
      return
    }
    const key = `${rating ?? ''}|${nextReviewText}`
    if (prevScheduleRef.current && prevScheduleRef.current !== key) {
      popElement(nextBadgeRef.current, 'is-pulse', 340)
    }
    prevScheduleRef.current = key
  }, [res, nextReviewText, rating])

  if (!res) return null

  if (res.correct) {
    return (
      <div className="eg-fb ok">
        <div className="eg-fb-top">
          <span className="eg-fb-status">拼对了</span>
          {nextReviewText ? (
            <span ref={nextBadgeRef} className="eg-srs-next">
              {nextReviewText}
            </span>
          ) : null}
        </div>
        {res.srs && res.srs.canRate && res.srs.ratingPreviews ? (
          <div className="eg-fsrs-rate" role="group" aria-label="记忆体感评分（快捷键 1 / 2 / 3）">
            <span className="eg-fsrs-rate-lbl">记忆体感</span>
            <div className="eg-fsrs-rate-btns">
              {FSRS_RATINGS.map((opt) => {
                const preview = res.srs.ratingPreviews[opt.key]
                if (!preview) return null
                const active = res.srs.rating === opt.rating
                return (
                  <button
                    key={opt.key}
                    type="button"
                    className={'eg-fsrs-btn' + (active ? ' active' : '')}
                    aria-pressed={active ? 'true' : 'false'}
                    disabled={busy || rateBusy}
                    title={'快捷键 ' + opt.keyHint + '：' + opt.label + '（' + preview.text + '）'}
                    onClick={() => onRate(opt.rating)}
                  >
                    <kbd className="eg-fsrs-key">{opt.keyHint}</kbd>
                    <span className="eg-fsrs-lbl">{opt.label}</span>
                    <span className="eg-fsrs-iv">{preview.text}</span>
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}
        {res.reference && /[^a-zA-Z]/.test(res.reference) ? (
          <div className="eg-fb-ref">
            <span className="lbl">正确拼写</span>
            {res.reference}
          </div>
        ) : null}
        <WordPhoneticRow
          uk={res.uk}
          us={res.us}
          phonetic={res.phonetic}
          word={res.reference}
          phoneticMode={phoneticMode}
          onCyclePhoneticMode={onCyclePhoneticMode}
        />
        <WordExampleBlock itemId={itemId} example={res.example} exampleZh={res.exampleZh} word={res.reference} highlight={true} />
        <WordMorphemeBlock
          word={res.reference}
          meaning={res.zh}
          pos={res.pos}
          bankId={bankId}
          visible={true}
          onToggleLayout={onLayoutChange}
        />
      </div>
    )
  }

  return (
    <div className="eg-fb bad">
      <div className={'eg-collapse eg-word-miss-wrap' + (!revealed ? ' open' : '')} aria-hidden={revealed ? 'true' : 'false'}>
        <div className="eg-collapse-inner">
          <div className="eg-word-miss">
            {(res.revealed ? '已按错误记录，可再试一次或查看答案 · ' : '拼写有误，可再试一次或查看答案 · ') +
              ((res.srs && res.srs.nextReviewText) || '5 分钟后再次巩固')}
          </div>
        </div>
      </div>
      <div className={'eg-collapse eg-word-reveal' + (revealed ? ' open' : '')} aria-hidden={revealed ? 'false' : 'true'} inert={revealed ? undefined : true}>
        <div className="eg-collapse-inner">
          {res.revealed ? (
            <div className="eg-word-miss is-reveal">
              {'已按错误记录，可点“再试一次”拼写 · ' + ((res.srs && res.srs.nextReviewText) || '5 分钟后再次巩固')}
            </div>
          ) : null}
          <div className="eg-fb-ref">
            <span className="lbl">正确拼写</span>
            {res.reference}
          </div>
          <WordPhoneticRow
            uk={res.uk}
            us={res.us}
            phonetic={res.phonetic}
            word={res.reference}
            phoneticMode={phoneticMode}
            onCyclePhoneticMode={onCyclePhoneticMode}
          />
          <WordExampleBlock itemId={itemId} example={res.example} exampleZh={res.exampleZh} word={res.reference} highlight={true} />
          <WordMorphemeBlock
            word={res.reference}
            meaning={res.zh}
            pos={res.pos}
            bankId={bankId}
            visible={revealed}
            onToggleLayout={onLayoutChange}
          />
        </div>
      </div>
    </div>
  )
}
