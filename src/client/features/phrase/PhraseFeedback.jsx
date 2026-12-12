import React, { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '#client/core/api.js'
import { useCopyFeedback } from '#client/core/clipboard.js'
import { useScrollFade } from '#client/core/hooks.js'
import { isEditableElement, normalizeEnglish, splitByTerms } from '#client/core/text.js'
import { useSharedSelector } from '#client/core/store.js'
import { playTts, useTtsState } from '#client/core/tts.js'
import { bounceButton, clamp, useCountUp } from '#client/components/motion.js'
import { ScoreRing } from '#client/components/ScoreRing.jsx'
import { SpeakButton, SpeakIcon } from '#client/components/SpeakButton.jsx'
import { phraseVerdict } from './phraseVerdict.js'

function hasAnalysisContent(data) {
  return Boolean(
    data &&
      (data.orderNote ||
        (Array.isArray(data.blocks) && data.blocks.length > 0) ||
        (Array.isArray(data.points) && data.points.length > 0)),
  )
}

export function PhraseFeedback({
  open = true,
  card,
  answer,
  submittedAnswer,
  feedback,
  attempt,
  prevScore,
  busy,
  onRetry,
  onNext,
}) {
  const { copied, copy, reset: resetCopy } = useCopyFeedback(1600)
  const ttsEnabled = useSharedSelector((s) => !(s.settings && s.settings.ttsEnabled === false))
  const ttsState = useTtsState()
  const explainAbortRef = useRef(null)
  const bodyRef = useRef(null)
  const initialAnalysis = feedback && feedback.analysis ? feedback.analysis : null
  const [analysis, setAnalysis] = useState(initialAnalysis)
  const [analysisOpen, setAnalysisOpen] = useState(() =>
    Boolean(initialAnalysis && (!feedback.correct || clamp(Number(feedback.score) || 0, 0, 100) < 88)),
  )
  const [analysisLoading, setAnalysisLoading] = useState(false)
  const [analysisError, setAnalysisError] = useState('')
  const displayScore = useCountUp(feedback ? feedback.score : 0, !!feedback)
  const bodyFade = useScrollFade(bodyRef, [feedback, analysisOpen, analysisLoading, analysis, analysisError])

  useEffect(() => {
    resetCopy()
    if (explainAbortRef.current) {
      explainAbortRef.current.abort()
      explainAbortRef.current = null
    }
    const nextAnalysis = feedback && feedback.analysis ? feedback.analysis : null
    setAnalysis(nextAnalysis)
    setAnalysisOpen(Boolean(nextAnalysis && (!feedback.correct || clamp(Number(feedback.score) || 0, 0, 100) < 88)))
    setAnalysisLoading(false)
    setAnalysisError('')
    return () => {
      if (explainAbortRef.current) {
        explainAbortRef.current.abort()
        explainAbortRef.current = null
      }
    }
  }, [feedback, resetCopy])

  // Enter triggers the primary action on the feedback card (retry when missed, next when passed).
  useEffect(() => {
    if (!open || !feedback || busy) return undefined
    const onKeyDown = (e) => {
      if (e.key !== 'Enter' || e.isComposing || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
      const el = e.target
      if (isEditableElement(el) || (el && el.closest && el.closest('button, a'))) return
      e.preventDefault()
      if (feedback.correct) onNext()
      else if (onRetry) onRetry()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, feedback, busy, onNext, onRetry])

  const handleCopy = () => {
    if (feedback && feedback.reference) copy(feedback.reference)
  }

  const ok = !!feedback.correct
  const verdict = phraseVerdict(feedback)
  const promptZh = feedback.zh || (card && card.zh) || ''
  const mine = String(submittedAnswer !== undefined ? submittedAnswer : answer || '').trim()
  const reference = feedback.reference || ''
  const corrected = feedback.corrected || ''
  const score = clamp(Number(feedback.score) || 0, 0, 100)
  const hasEnglishAttempt = /[a-zA-Z]{2,}/.test(mine)
  const showCorrected =
    score >= 40 &&
    hasEnglishAttempt &&
    corrected &&
    normalizeEnglish(corrected) !== normalizeEnglish(reference) &&
    normalizeEnglish(corrected) !== normalizeEnglish(mine)
  const bankWords =
    Array.isArray(feedback.bankWords) && feedback.bankWords.length
      ? feedback.bankWords
      : card && Array.isArray(card.bankWords)
        ? card.bankWords
        : []
  const refParts = reference && bankWords.length ? splitByTerms(reference, bankWords) : [reference || '—']
  const highlights = Array.isArray(feedback.highlights) ? feedback.highlights : []
  const delta = prevScore !== null && prevScore !== undefined ? score - prevScore : 0
  const canRetry = !!(card && onRetry)
  const fromSession = (feedback.source || (card && card.source)) === 'session'
  const canExplain = Boolean(promptZh && reference)

  const requestAnalysis = useCallback(async () => {
    if (!promptZh || !reference) return
    if (explainAbortRef.current) {
      explainAbortRef.current.abort()
    }
    const ac = new AbortController()
    explainAbortRef.current = ac
    setAnalysisOpen(true)
    setAnalysisLoading(true)
    setAnalysisError('')
    try {
      const res = await api('/phrase/explain', {
        method: 'POST',
        body: JSON.stringify({
          id: (card && card.id) || '',
          zh: promptZh,
          reference,
          answer: mine,
        }),
        signal: ac.signal,
      })
      if (explainAbortRef.current !== ac || ac.signal.aborted) return
      const next = res && res.analysis ? res.analysis : null
      if (!hasAnalysisContent(next)) {
        setAnalysis(null)
        setAnalysisError('暂未生成有效解析，请重试')
        return
      }
      setAnalysis(next)
    } catch (e) {
      if (explainAbortRef.current !== ac || ac.signal.aborted || (e && e.name === 'AbortError')) return
      setAnalysisError((e && e.message) || '翻译解析失败，请重试')
    } finally {
      if (explainAbortRef.current === ac) {
        explainAbortRef.current = null
        setAnalysisLoading(false)
      }
    }
  }, [card, promptZh, reference, mine])

  const toggleAnalysis = useCallback(() => {
    if (analysisLoading) return
    if (analysisOpen) {
      setAnalysisOpen(false)
      return
    }
    if (hasAnalysisContent(analysis)) {
      setAnalysisOpen(true)
      return
    }
    requestAnalysis()
  }, [analysisLoading, analysisOpen, analysis, requestAnalysis])

  return (
    <div className={'eg-fb is-phrase ' + verdict.tone} data-nodrag="true">
      <div className="eg-fb-hero">
        <ScoreRing score={score} displayScore={displayScore} />
        <div className="eg-fb-verdict">
          <div className="eg-fb-headline">
            <span className="eg-fb-status">{verdict.title}</span>
            {feedback.exact ? <span className="eg-fb-pill tone">完全匹配</span> : null}
            {fromSession ? <span className="eg-fb-pill">结合当前会话</span> : null}
            {attempt > 1 ? <span className="eg-fb-pill">{'第 ' + attempt + ' 次尝试'}</span> : null}
            {delta > 0 ? <span className="eg-fb-pill up">{'↑ +' + delta + ' 分'}</span> : null}
          </div>
          <div className="eg-fb-sub">{verdict.sub}</div>
        </div>
      </div>
      <div
        ref={bodyRef}
        className={
          'eg-fb-body eg-scroll-fade' +
          (bodyFade.top ? ' has-fade-top' : '') +
          (bodyFade.bottom ? ' has-fade-bottom' : '')
        }
      >
        {promptZh ? (
          <div className="eg-fb-prompt">
            <span className="eg-fb-tag">原句</span>
            <span className="eg-fb-zh">{promptZh}</span>
          </div>
        ) : null}
        <div className="eg-fb-mine">
          <div className="eg-fb-boxhead">
            <span className="lbl">
              <span aria-hidden="true">{ok ? '✓' : '✗'}</span>
              你的作答
            </span>
          </div>
          <div className={'eg-fb-mine-text' + (mine ? '' : ' empty')}>{mine || '（未输入有效内容）'}</div>
        </div>
        <div className="eg-fb-ref">
          <div className="eg-fb-boxhead">
            <div className="eg-fb-boxhead-left">
              <span className="lbl">参考译文</span>
              {bankWords.length ? (
                <span className="eg-fb-banktag" title="融入的词库词">
                  {'词库 · ' + bankWords.join(' / ')}
                </span>
              ) : null}
            </div>
            {reference ? (
              <div className="eg-fb-head-actions">
                <SpeakButton
                  speakKey={'phrase-ref-' + reference.slice(0, 36)}
                  text={reference}
                  variant="pill"
                  label="朗读"
                  playingLabel="停止"
                  title="朗读参考译文"
                />
                <button
                  type="button"
                  className={'eg-copybtn' + (copied ? ' copied' : '')}
                  onClick={handleCopy}
                  title="复制参考译文"
                >
                  {copied ? '已复制 ✓' : '复制'}
                </button>
              </div>
            ) : null}
          </div>
          <div className="eg-fb-ref-text">
            {refParts.map((part, i) =>
              i % 2 ? (
                <mark className="eg-eg-hit" key={i}>
                  {part}
                </mark>
              ) : (
                <span key={i}>{part}</span>
              ),
            )}
          </div>
        </div>
        {showCorrected ? (
          <div className="eg-fb-corr">
            <div className="eg-fb-boxhead">
              <span className="lbl">贴近你思路的改写</span>
              <SpeakButton
                speakKey={'phrase-corr-' + corrected.slice(0, 36)}
                text={corrected}
                variant="pill"
                label="朗读"
                playingLabel="停止"
                title="朗读改写句"
              />
            </div>
            <div className="eg-fb-corr-text">{corrected}</div>
          </div>
        ) : null}
        {canExplain ? (
          <div className={'eg-fb-analysis' + (analysisOpen ? ' is-open' : '')}>
            <button
              type="button"
              className="eg-fb-analysis-toggle"
              aria-expanded={analysisOpen ? 'true' : 'false'}
              onClick={toggleAnalysis}
              disabled={analysisLoading}
            >
              <span className="eg-fb-analysis-left">
                <span className="caret" aria-hidden="true">
                  ▸
                </span>
                <span className="title">翻译与语序解析</span>
              </span>
              <span className="meta">
                {analysisLoading
                  ? '解析中…'
                  : analysisOpen
                    ? '收起'
                    : hasAnalysisContent(analysis)
                      ? '展开语序拆解'
                      : '拆解语序与译法'}
              </span>
            </button>
            <div className={'eg-collapse' + (analysisOpen ? ' open' : '')} aria-hidden={analysisOpen ? 'false' : 'true'}>
              <div className="eg-collapse-inner">
                <div className="eg-fb-analysis-body">
                  {analysisLoading ? (
                    <div className="eg-analysis-loading">
                      <span className="eg-spin" />
                      正在拆解英文语序与译法…
                    </div>
                  ) : analysisError ? (
                    <div className="eg-analysis-err">
                      <span>{analysisError}</span>
                      <button
                        type="button"
                        className="eg-fb-analysis-retry"
                        tabIndex={analysisOpen ? undefined : -1}
                        onClick={requestAnalysis}
                      >
                        重试
                      </button>
                    </div>
                  ) : hasAnalysisContent(analysis) ? (
                    <>
                      {Array.isArray(analysis.blocks) && analysis.blocks.length ? (
                        <div className="eg-order-sec">
                          <div className="eg-analysis-sub">英文组装顺序</div>
                          <ol className="eg-order-list">
                            {analysis.blocks.map((blk, bi) => (
                              <li className="eg-order-step" key={bi}>
                                <span className="eg-order-num" aria-hidden="true">
                                  {bi + 1}
                                </span>
                                <div className="eg-order-main">
                                  <div className="eg-order-top">
                                    <span className="eg-order-role">{blk.role}</span>
                                    <span className="eg-order-en">{blk.en}</span>
                                  </div>
                                  <div className="eg-order-zh">{blk.zh}</div>
                                </div>
                              </li>
                            ))}
                          </ol>
                        </div>
                      ) : null}
                      {analysis.orderNote ? (
                        <div className="eg-analysis-note">
                          <span className="b">语序思路</span>
                          <span className="txt">{analysis.orderNote}</span>
                        </div>
                      ) : null}
                      {Array.isArray(analysis.points) && analysis.points.length ? (
                        <ul className="eg-analysis-pts">
                          {analysis.points.map((pt, pi) => (
                            <li className="eg-analysis-pt" key={pi}>
                              <span className="focus">{pt.focus}</span>
                              <span className="note">{pt.note}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : null}
        {feedback.tip ? (
          <div className="eg-fb-tip">
            <span className="b">点评</span>
            <span>{feedback.tip}</span>
          </div>
        ) : null}
        {highlights.length ? (
          <div className="eg-fb-hl">
            <div className="eg-fb-hl-lbl">核心表达</div>
            <div className="eg-fb-hl-list">
              {highlights.map((item, i) => {
                const hlKey = `phrase-hl-${i}-${String(item.en || '').slice(0, 24)}`
                const isPlaying = ttsEnabled && ttsState.activeKey === hlKey && ttsState.status === 'playing'
                return (
                  <span
                    className={'eg-hl-chip' + (ttsEnabled && item.en ? ' is-speakable' : '') + (isPlaying ? ' is-playing' : '')}
                    key={i}
                    role={ttsEnabled && item.en ? 'button' : undefined}
                    tabIndex={ttsEnabled && item.en ? 0 : undefined}
                    title={ttsEnabled && item.en ? '点击朗读：' + item.en : undefined}
                    onClick={ttsEnabled && item.en ? () => playTts({ key: hlKey, text: item.en }) : undefined}
                    onKeyDown={
                      ttsEnabled && item.en
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault()
                              playTts({ key: hlKey, text: item.en })
                            }
                          }
                        : undefined
                    }
                  >
                    {ttsEnabled && item.en ? (
                      <SpeakIcon status={isPlaying ? 'playing' : 'idle'} size={11} />
                    ) : null}
                    <span className="en">{item.en}</span>
                    <span className="zh">{item.zh}</span>
                  </span>
                )
              })}
            </div>
          </div>
        ) : null}
      </div>
      <div className="eg-fb-actions">
        {ok ? (
          <>
            <button
              className="eg-btn primary"
              onClick={onNext}
              onPointerDown={bounceButton}
              disabled={busy}
              title="回车下一题"
              aria-keyshortcuts="Enter"
            >
              下一题 →
            </button>
            {canRetry ? (
              <button className="eg-btn" onClick={onRetry} disabled={busy}>
                ↺ 再试一次
              </button>
            ) : null}
          </>
        ) : (
          <>
            {canRetry ? (
              <button
                className="eg-btn primary"
                onClick={onRetry}
                onPointerDown={bounceButton}
                disabled={busy}
                title="回车再试一次"
                aria-keyshortcuts="Enter"
              >
                ↺ 再试一次
              </button>
            ) : null}
            <button className={canRetry ? 'eg-btn' : 'eg-btn primary'} onClick={onNext} disabled={busy}>
              下一题 →
            </button>
          </>
        )}
        <span className="eg-kbd" title={ok ? '按 Enter 进入下一题' : '按 Enter 再试一次'}>
          <kbd>↵</kbd> {ok ? '下一题' : '再试'}
        </span>
      </div>
    </div>
  )
}
