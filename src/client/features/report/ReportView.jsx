import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { api } from '#client/core/api.js'
import { stopTts } from '#client/core/tts.js'
import { bounceButton } from '#client/components/motion.js'
import { SpeakButton } from '#client/components/SpeakButton.jsx'
import { groupSegmentsBySentence, segmentReportParagraphs } from './reportHighlight.js'
import { ReportParagraph } from './ReportParagraph.jsx'
import { ReportPractice } from './ReportPractice.jsx'

export function ReportView({
  report,
  loading,
  enriching,
  enrichError,
  error,
  activeTermId = null,
  onWordLookup,
  onRefresh,
  onRetryEnrich,
}) {
  // Progressive reveals: 'g<p>' = paragraph gist, 's<n>' = sentence n translation + inline structure cues.
  const [reveal, setReveal] = useState({})
  // On-demand sentence explanations: { [key]: { open, loading, data, error } }
  const [explains, setExplains] = useState({})
  const reportRef = useRef(null)
  const reportGenRef = useRef(0)

  const reportKey = report
    ? report.id || `${report.date || ''}|${report.title || ''}|${report.body || ''}`
    : ''

  useEffect(() => {
    reportGenRef.current += 1
    stopTts()
    setReveal({})
    setExplains({})
  }, [reportKey])

  const body = report ? String(report.body || '') : ''
  const highlights = report && Array.isArray(report.highlights) ? report.highlights : []
  const paragraphs = useMemo(() => body.split(/\n{2,}/).filter(Boolean), [body])
  const { segmentsByParagraph, matchedCount } = useMemo(
    () => segmentReportParagraphs(paragraphs, highlights),
    [paragraphs, highlights],
  )
  // Sentence structure is only used when it lines up 1:1 with the rendered paragraphs.
  const structure = useMemo(() => {
    const list = report && Array.isArray(report.paragraphs) ? report.paragraphs : []
    if (!list.length || list.length !== paragraphs.length) return null
    let base = 0
    let revealable = 0
    const items = segmentsByParagraph.map((segs, i) => {
      const p = list[i] || {}
      const sentences = Array.isArray(p.sentences) ? p.sentences : []
      const groups = groupSegmentsBySentence(paragraphs[i], segs, sentences)
      const item = { gist: groups && p.gist_zh ? String(p.gist_zh) : '', sentences: groups ? sentences : [], groups, base }
      if (groups) {
        base += sentences.length
        revealable += sentences.filter((s) => s && s.zh).length
      }
      return item
    })
    return revealable || items.some((it) => it.gist) || (enriching && items.some((it) => it.groups))
      ? { items, revealable }
      : null
  }, [report, paragraphs, segmentsByParagraph, enriching])

  const toggleGist = useCallback((key) => {
    setReveal((prev) => {
      const next = { ...prev }
      if (next[key]) delete next[key]
      else next[key] = true
      return next
    })
  }, [])

  const toggleSentence = useCallback(
    (key) => {
      const wasOpen = !!reveal[key]
      setReveal((prev) => {
        const next = { ...prev }
        if (next[key]) delete next[key]
        else next[key] = true
        return next
      })
      if (wasOpen) {
        setExplains((prev) => {
          if (!prev[key] || !prev[key].open) return prev
          return { ...prev, [key]: { ...prev[key], open: false } }
        })
      }
    },
    [reveal],
  )

  const handleExplainToggle = useCallback(
    async ({ key, pIdx, sIdx, sentence, paragraphText, retry = false }) => {
      const cur = explains[key]
      if (!retry && cur && cur.loading) return
      if (!retry && cur && cur.open && (cur.data || cur.error)) {
        setExplains((prev) => ({ ...prev, [key]: { ...prev[key], open: false } }))
        return
      }
      const cached = (cur && cur.data) || (sentence && sentence.explain) || null
      if (!retry && cached) {
        setExplains((prev) => ({ ...prev, [key]: { open: true, loading: false, data: cached, error: '' } }))
        return
      }
      const gen = reportGenRef.current
      setExplains((prev) => ({ ...prev, [key]: { open: true, loading: true, data: null, error: '' } }))
      try {
        const res = await api('/report/explain', {
          method: 'POST',
          body: JSON.stringify({
            date: report && report.date,
            paragraphIndex: pIdx,
            sentenceIndex: sIdx,
            en: sentence.en,
            zh: sentence.zh || '',
            context: paragraphText,
            level: report && report.level,
          }),
        })
        if (reportGenRef.current !== gen) return
        const data = res && res.explain ? res.explain : null
        setExplains((prev) => ({
          ...prev,
          [key]: data
            ? { open: true, loading: false, data, error: '' }
            : { open: true, loading: false, data: null, error: '讲解生成失败，请重试' },
        }))
      } catch (err) {
        if (reportGenRef.current !== gen) return
        setExplains((prev) => ({
          ...prev,
          [key]: { open: true, loading: false, data: null, error: (err && err.message) || '讲解生成失败，请重试' },
        }))
      }
    },
    [explains, report],
  )

  if (loading && !report) {
    return (
      <div className="eg-loading is-stage">
        <span className="eg-spin" />
        正在生成今日文章…
      </div>
    )
  }
  if (!report) {
    return (
      <div>
        <div className="eg-loading">{error ? <span className="eg-err">{error}</span> : '暂无文章。'}</div>
        <div className="eg-actions">
          <button className="eg-btn primary" onClick={onRefresh}>
            生成今日文章
          </button>
        </div>
      </div>
    )
  }

  const questions = report.questions || []
  const wordCount = (body.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length
  const meta = [report.date, report.level, wordCount ? wordCount + ' 词' : '', matchedCount ? matchedCount + ' 个重点词' : '']
    .filter(Boolean)
    .join(' · ')

  const revealedCount = structure
    ? structure.items.reduce(
        (sum, it) => sum + it.sentences.filter((s, si) => s && s.zh && reveal['s' + (it.base + si)]).length,
        0,
      )
    : 0
  const footHint = enriching
    ? '中文译文、段意与翻译小题生成中…'
    : structure
      ? revealedCount
        ? `已看 ${revealedCount}/${structure.revealable} 句译文 · 划词或按住 Option/Alt 单击可查义`
        : '划词或按住 Option/Alt 单击可查义，点句子看译文'
      : '划词或按住 Option/Alt 单击可查义'

  const handleWordClick = useCallback(
    (e, seg) => {
      if (!onWordLookup || !seg || !seg.text) return
      e.stopPropagation()
      const target = e.currentTarget
      const anchorRect = target && typeof target.getBoundingClientRect === 'function' ? target.getBoundingClientRect() : null
      const sentEl = target && typeof target.closest === 'function' ? target.closest('.eg-rsent, .eg-rp') : null
      const rawContext = sentEl ? String(sentEl.textContent || '').replace(/\s+/g, ' ').trim() : ''
      onWordLookup({
        text: seg.text,
        context: rawContext,
        anchorRect,
        trigger: 'report-mark',
        highlightItem: seg.item || null,
      })
    },
    [onWordLookup],
  )

  return (
    <div className="eg-report" ref={reportRef} data-nodrag="true">
      <div className="r-top">
        <h2 className="eg-rtitle">{report.title || 'Daily Report'}</h2>
      </div>
      <div className="eg-rmeta-row">
        {meta || enriching ? (
          <div className="eg-rmeta-left">
            {meta ? <div className="eg-rmeta">{meta}</div> : null}
            {enriching ? (
              <span className="eg-renrich-pill" role="status" aria-live="polite">
                <span className="eg-spin" />
                中文译文生成中…
              </span>
            ) : null}
          </div>
        ) : (
          <span />
        )}
        <div className="eg-rmeta-actions">
          {paragraphs.length ? (
            <SpeakButton
              speakKey={'report-full-' + reportKey}
              items={report.title ? [report.title, ...paragraphs] : paragraphs}
              variant="pill"
              label="听全文"
              playingLabel="停止朗读"
              title="按段落连续朗读今日文章"
            />
          ) : null}
          <button
            type="button"
            className="eg-rrefresh"
            onClick={onRefresh}
            disabled={loading}
            title="重新生成一篇今日文章"
          >
            {loading ? '生成中…' : '↻ 换一篇'}
          </button>
        </div>
      </div>
      {report.fallback ? (
        <div className="eg-rnotice">
          <span className="eg-rnotice-text">
            生成未成功，当前显示内置示例文章{report.fallbackReason ? `（${report.fallbackReason}）` : ''}
          </span>
          <button type="button" className="eg-rslot-btn" onClick={onRefresh} disabled={loading}>
            重试
          </button>
        </div>
      ) : null}
      {enrichError && !enriching && !report.fallback ? (
        <div className="eg-rnotice is-err">
          <span className="eg-rnotice-text">{enrichError}</span>
          {onRetryEnrich ? (
            <button type="button" className="eg-rslot-btn" onClick={onRetryEnrich}>
              重试
            </button>
          ) : null}
        </div>
      ) : null}
      {error ? <div className="eg-rnotice is-err">{error}</div> : null}
      {report.summary_zh ? <p className="eg-rsum">{report.summary_zh}</p> : null}
      {segmentsByParagraph.map((segs, i) => (
        <ReportParagraph
          key={i}
          index={i}
          segs={segs}
          paragraphText={paragraphs[i]}
          info={structure ? structure.items[i] : null}
          enriching={enriching}
          reveal={reveal}
          explains={explains}
          activeTermId={activeTermId}
          onToggleGist={toggleGist}
          onToggleSentence={toggleSentence}
          onExplainToggle={handleExplainToggle}
          onWordClick={handleWordClick}
        />
      ))}
      <ReportPractice
        report={report}
        questions={questions}
        enriching={enriching}
        enrichError={enrichError}
        onRetryEnrich={onRetryEnrich}
      />
      <div className="eg-report-foot">
        {enrichError && !enriching ? (
          <span className="eg-report-foot-err">
            <span>{enrichError}</span>
            {onRetryEnrich ? (
              <button type="button" className="eg-rslot-btn" onClick={onRetryEnrich}>
                重试
              </button>
            ) : null}
          </span>
        ) : (
          <span className="eg-report-foot-hint">{footHint}</span>
        )}
        <button type="button" className="eg-btn" onClick={onRefresh} onPointerDown={bounceButton} disabled={loading}>
          {loading ? '生成中…' : '↻ 换一篇'}
        </button>
      </div>
    </div>
  )
}
