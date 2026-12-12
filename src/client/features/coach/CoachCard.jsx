import React, { useState } from 'react'
import { useCopyFeedback } from '#client/core/clipboard.js'
import { useSharedSelector } from '#client/core/store.js'
import { playTts, useTtsState } from '#client/core/tts.js'
import { SpeakButton, SpeakIcon } from '#client/components/SpeakButton.jsx'

/** Render `**word**` stress markers as bold React elements without raw HTML. */
export function renderStressedEnglish(text) {
  const src = String(text || '')
  if (!src) return null
  const parts = src.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong className="eg-coach-stress" key={idx}>
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>
  })
}

export function stripStress(text) {
  return String(text || '').replace(/\*\*([^*]+)\*\*/g, '$1')
}

function formatRelTime(iso) {
  if (!iso) return ''
  const ts = Date.parse(iso)
  if (!Number.isFinite(ts)) return ''
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000))
  if (diffSec < 45) return '刚刚'
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return diffMin + ' 分钟前'
  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) return diffHour + ' 小时前'
  const d = new Date(ts)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const min = String(d.getMinutes()).padStart(2, '0')
  return `${mm}-${dd} ${hh}:${min}`
}

function scoreTone(score) {
  if (score >= 85) return 'ok'
  if (score >= 65) return 'mid'
  return 'warn'
}

export function CoachCard({ entry, busy, onDelete }) {
  const { copied, copy } = useCopyFeedback(1500)
  const [expanded, setExpanded] = useState(false)
  const ttsEnabled = useSharedSelector((s) => !(s.settings && s.settings.ttsEnabled === false))
  const ttsState = useTtsState()

  const isZh2En = entry.mode === 'zh2en'
  const plainSpoken = stripStress(entry.spokenEn)
  const plainCasual = stripStress(entry.casualEn)
  const highlights = Array.isArray(entry.highlights) ? entry.highlights : []
  const orig = String(entry.originalText || '')
  const isLongOrig = orig.length > 86

  const handleCopy = () => {
    if (plainSpoken) copy(plainSpoken)
  }

  return (
    <article className={'eg-coach-card ' + (isZh2En ? 'is-zh2en' : 'is-en2zh')}>
      <header className="eg-coach-card-head">
        <div className="eg-coach-card-meta">
          <span className={'eg-coach-dir ' + (isZh2En ? 'zh2en' : 'en2zh')}>
            {isZh2En ? '中→英' : entry.mixed ? '中英补全' : '英→中'}
          </span>
          {!isZh2En && entry.score !== null && entry.score !== undefined ? (
            <span className={'eg-coach-score ' + scoreTone(entry.score)}>{entry.score + ' 分'}</span>
          ) : null}
          {!isZh2En && entry.verdict ? <span className="eg-coach-verdict">{entry.verdict}</span> : null}
          {entry.createdAt ? <span className="eg-coach-time">{formatRelTime(entry.createdAt)}</span> : null}
        </div>
        <div className="eg-coach-card-actions">
          {plainSpoken ? (
            <button
              type="button"
              className={'eg-copybtn' + (copied ? ' copied' : '')}
              onClick={handleCopy}
              title={isZh2En ? '复制口语英文' : '复制地道改写'}
            >
              {copied ? '已复制 ✓' : '复制'}
            </button>
          ) : null}
          <button
            type="button"
            className="eg-coach-del"
            disabled={busy}
            title="删除这条记录"
            aria-label="删除这条记录"
            onClick={() => onDelete && onDelete(entry.id)}
          >
            ×
          </button>
        </div>
      </header>

      {isZh2En ? (
        <div className="eg-coach-card-body">
          <div className={'eg-coach-orig' + (isLongOrig && !expanded ? ' is-clamped' : '')}>
            <span className="eg-coach-lbl">原指令</span>
            <span className="eg-coach-orig-txt">{orig}</span>
            {isLongOrig ? (
              <button type="button" className="eg-coach-more" onClick={() => setExpanded((v) => !v)}>
                {expanded ? '收起' : '展开'}
              </button>
            ) : null}
          </div>

          <div className="eg-coach-en-box">
            <div className="eg-coach-box-lbl">
              <span>地道口语</span>
              <div className="eg-coach-box-right">
                <span className="eg-coach-rhythm-hint">加粗为句内重读词</span>
                {plainSpoken ? (
                  <div className="eg-coach-box-btns">
                    <SpeakButton
                      speakKey={'coach-en-' + entry.id}
                      text={plainSpoken}
                      variant="pill"
                      label="朗读"
                      playingLabel="停止"
                      title="播放地道口语"
                    />
                    <SpeakButton
                      speakKey={'coach-slow-' + entry.id}
                      text={plainSpoken}
                      rate="slow"
                      variant="pill"
                      label="慢速"
                      playingLabel="停止"
                      title="0.8× 慢速跟读重音与节奏"
                    />
                  </div>
                ) : null}
              </div>
            </div>
            <div className="eg-coach-en">{renderStressedEnglish(entry.spokenEn)}</div>
          </div>

          {entry.casualEn ? (
            <div className="eg-coach-casual">
              <div className="eg-coach-casual-head">
                <span className="eg-coach-lbl">更随口</span>
                <SpeakButton
                  speakKey={'coach-casual-' + entry.id}
                  text={plainCasual}
                  variant="mini"
                  title="朗读更随口表达"
                />
              </div>
              <span className="eg-coach-casual-txt">{renderStressedEnglish(entry.casualEn)}</span>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="eg-coach-card-body">
          <div className={'eg-coach-orig' + (isLongOrig && !expanded ? ' is-clamped' : '')}>
            <span className="eg-coach-lbl">你说的</span>
            <span className="eg-coach-orig-txt is-en">{orig}</span>
            {isLongOrig ? (
              <button type="button" className="eg-coach-more" onClick={() => setExpanded((v) => !v)}>
                {expanded ? '收起' : '展开'}
              </button>
            ) : null}
          </div>

          <div className="eg-coach-back">
            <span className="eg-coach-lbl">对方听来（中文回译）</span>
            <span className="eg-coach-back-txt">{entry.summaryZh}</span>
          </div>

          {entry.asrHint ? (
            <div className="eg-coach-asr">
              <span className="eg-coach-asr-tag">语音识别提醒</span>
              <span>{entry.asrHint}</span>
            </div>
          ) : null}

          <div className="eg-coach-en-box">
            <div className="eg-coach-box-lbl">
              <span>地道口语</span>
              <div className="eg-coach-box-right">
                {entry.score >= 92 ? (
                  <span className="eg-coach-nat-tag">表达很自然</span>
                ) : (
                  <span className="eg-coach-rhythm-hint">加粗为重读词</span>
                )}
                {plainSpoken ? (
                  <div className="eg-coach-box-btns">
                    <SpeakButton
                      speakKey={'coach-en-' + entry.id}
                      text={plainSpoken}
                      variant="pill"
                      label="朗读"
                      playingLabel="停止"
                      title="播放地道口语"
                    />
                    <SpeakButton
                      speakKey={'coach-slow-' + entry.id}
                      text={plainSpoken}
                      rate="slow"
                      variant="pill"
                      label="慢速"
                      playingLabel="停止"
                      title="0.8× 慢速跟读重音与节奏"
                    />
                  </div>
                ) : null}
              </div>
            </div>
            <div className="eg-coach-en">{renderStressedEnglish(entry.spokenEn)}</div>
          </div>

          {entry.tip ? (
            <div className="eg-coach-tip">
              <span className="eg-coach-tip-lbl">点评</span>
              <span>{entry.tip}</span>
            </div>
          ) : null}
        </div>
      )}

      {highlights.length ? (
        <div className="eg-coach-hl">
          {highlights.map((item, idx) => {
            const hlKey = `coach-hl-${entry.id}-${idx}`
            const isPlaying = ttsEnabled && ttsState.activeKey === hlKey && ttsState.status === 'playing'
            return (
              <span
                className={'eg-hl-chip' + (ttsEnabled && item.en ? ' is-speakable' : '') + (isPlaying ? ' is-playing' : '')}
                key={idx}
                role={ttsEnabled && item.en ? 'button' : undefined}
                tabIndex={ttsEnabled && item.en ? 0 : undefined}
                title={ttsEnabled && item.en ? '点击朗读：' + item.en : undefined}
                onClick={
                  ttsEnabled && item.en
                    ? () => playTts({ key: hlKey, text: item.en })
                    : undefined
                }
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
      ) : null}
    </article>
  )
}
