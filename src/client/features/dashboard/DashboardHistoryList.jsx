import React, { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '#client/components/motion.js'
import { useSharedSelector } from '#client/core/store.js'
import { playTts, useTtsState } from '#client/core/tts.js'
import { SpeakButton, SpeakIcon } from '#client/components/SpeakButton.jsx'

export const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']
const WORD_LIMIT = 5
const PHRASE_LIMIT = 3

export function DashboardHistoryList({
  pageRecords,
  totalFilteredCount,
  safePage,
  totalPages,
  pageItems,
  flashDay,
  histHeadRef,
  onGoPage,
}) {
  const [expanded, setExpanded] = useState({})
  const ttsEnabled = useSharedSelector((s) => !(s.settings && s.settings.ttsEnabled === false))
  const ttsState = useTtsState()
  const closeTimersRef = useRef({})
  const openRafsRef = useRef({})

  useEffect(() => {
    return () => {
      const timers = closeTimersRef.current
      for (const k of Object.keys(timers)) clearTimeout(timers[k])
      const rafs = openRafsRef.current
      if (typeof cancelAnimationFrame === 'function') {
        for (const k of Object.keys(rafs)) cancelAnimationFrame(rafs[k])
      }
    }
  }, [])

  const toggleGroup = (key, extraCount = 0) => {
    const timers = closeTimersRef.current
    if (timers[key]) {
      clearTimeout(timers[key])
      delete timers[key]
    }
    const rafs = openRafsRef.current
    if (rafs[key]) {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafs[key])
      delete rafs[key]
    }
    const cur = expanded[key]
    if (cur === 'open' || cur === 'opening') {
      if (prefersReducedMotion()) {
        setExpanded((prev) => {
          const next = { ...prev }
          delete next[key]
          return next
        })
        return
      }
      setExpanded((prev) => ({ ...prev, [key]: 'closing' }))
      const delay = Math.min(260, 150 + Math.min(extraCount, 8) * 14 + 20)
      timers[key] = setTimeout(() => {
        delete timers[key]
        setExpanded((prev) => {
          if (prev[key] !== 'closing') return prev
          const next = { ...prev }
          delete next[key]
          return next
        })
      }, delay)
    } else {
      if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function') {
        setExpanded((prev) => ({ ...prev, [key]: 'open' }))
        return
      }
      setExpanded((prev) => ({ ...prev, [key]: 'opening' }))
      rafs[key] = requestAnimationFrame(() => {
        rafs[key] = requestAnimationFrame(() => {
          delete rafs[key]
          setExpanded((prev) => (prev[key] === 'opening' ? { ...prev, [key]: 'open' } : prev))
        })
      })
    }
  }

  const renderWordChip = (w, key, animCls, animStyle) => {
    const canSpeak = Boolean(ttsEnabled && w.en)
    const speakKey = 'hist-w-' + key + '-' + String(w.en || '').toLowerCase()
    const isPlaying = canSpeak && ttsState.activeKey === speakKey && ttsState.status === 'playing'
    return (
      <span
        className={'eg-wchip ' + (w.ok ? 'ok' : 'bad') + (canSpeak ? ' is-speakable' : '') + animCls}
        style={animStyle}
        key={key}
        role={canSpeak ? 'button' : undefined}
        tabIndex={canSpeak ? 0 : undefined}
        title={(w.ok ? '拼对了' : '没拼对') + (canSpeak ? ' · 点击朗读' : '')}
        onClick={canSpeak ? () => playTts({ key: speakKey, text: w.en }) : undefined}
        onKeyDown={
          canSpeak
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  playTts({ key: speakKey, text: w.en })
                }
              }
            : undefined
        }
      >
        {canSpeak ? <SpeakIcon status={isPlaying ? 'playing' : 'idle'} size={11} /> : null}
        <span className="w">{w.en}</span>
        {w.zh ? <span className="m">{w.zh}</span> : null}
      </span>
    )
  }

  const renderPhraseRow = (p, key, animCls, animStyle) => (
    <div className={'eg-sent ' + (p.ok ? 'ok' : 'bad') + animCls} style={animStyle} key={key}>
      <span className="mark">{p.ok ? '✓' : '✗'}</span>
      <div className="body">
        <div className="zh">{p.zh}</div>
        {p.en ? (
          <div className="eg-sent-en-row">
            <div className="en">{p.en}</div>
            <SpeakButton
              speakKey={'hist-p-' + key + '-' + p.en.slice(0, 24)}
              text={p.en}
              variant="mini"
              title="朗读历史句子"
            />
          </div>
        ) : null}
      </div>
    </div>
  )

  const renderMoreBtn = (key, total, limit, state) =>
    total > limit ? (
      <button
        className="eg-more"
        key="more"
        aria-expanded={state === 'open' || state === 'opening' ? 'true' : 'false'}
        onClick={() => toggleGroup(key, total - limit)}
      >
        {state === 'open' || state === 'opening' ? '收起' : '展开全部 · 共 ' + total + ' 条'}
      </button>
    ) : null

  return (
    <div>
      <div className="eg-hist-bar" ref={histHeadRef}>
        <div className="eg-hist-title">每日学习记录</div>
        <div className="eg-hist-meta">
          {'共 ' + totalFilteredCount + ' 天' + (totalPages > 1 ? ' · 第 ' + safePage + ' / ' + totalPages + ' 页' : '')}
        </div>
      </div>
      <div className="eg-hist">
        {pageRecords.map((rec) => {
          const dt = new Date(rec.day + 'T00:00:00')
          const wd = WEEKDAYS[dt.getDay()]
          const t = rec.totals || {}
          const allWords = rec.words || []
          const allPhrases = rec.phrases || []
          const wKey = rec.day + ':w'
          const pKey = rec.day + ':p'
          const wState = expanded[wKey]
          const pState = expanded[pKey]
          const headWords = allWords.slice(0, WORD_LIMIT)
          const extraWords = allWords.slice(WORD_LIMIT)
          const headPhrases = allPhrases.slice(0, PHRASE_LIMIT)
          const extraPhrases = allPhrases.slice(PHRASE_LIMIT)

          return (
            <div className={'eg-hist-day' + (flashDay === rec.day ? ' is-flash' : '')} id={'eg-hist-' + rec.day} key={rec.day}>
              <div className="eg-hist-head">
                <div className="eg-hist-date">
                  {dt.getMonth() + 1 + '月' + dt.getDate() + '日'}
                  <span className="wd">{'周' + wd}</span>
                </div>
                <div className="eg-hist-count">{'单词 ' + (t.words || 0) + ' · 句子 ' + (t.phrases || 0)}</div>
              </div>
              {allWords.length ? (
                <div>
                  <div className="eg-hist-sub">单词</div>
                  <div className="eg-wchips">{headWords.map((w, i) => renderWordChip(w, 'w' + i, '', undefined))}</div>
                  {extraWords.length && (wState === 'opening' || wState === 'open' || wState === 'closing') ? (
                    <div
                      className={'eg-extra-collapse' + (wState === 'open' ? ' open' : '')}
                      aria-hidden={wState === 'open' ? 'false' : 'true'}
                    >
                      <div className="eg-extra-inner">
                        <div className="eg-wchips eg-extra-wchips">
                          {extraWords.map((w, idx) => {
                            const animCls = wState === 'closing' ? ' is-leave' : ' is-enter'
                            const animStyle =
                              wState === 'closing'
                                ? { '--ri': Math.min(extraWords.length - 1 - idx, 8) }
                                : { '--i': Math.min(idx, 18) }
                            return renderWordChip(w, 'we' + idx, animCls, animStyle)
                          })}
                        </div>
                      </div>
                    </div>
                  ) : null}
                  {renderMoreBtn(wKey, allWords.length, WORD_LIMIT, wState)}
                </div>
              ) : null}
              {allPhrases.length ? (
                <div>
                  <div className="eg-hist-sub">句子</div>
                  <div className="eg-sents">{headPhrases.map((p, i) => renderPhraseRow(p, 'p' + i, '', undefined))}</div>
                  {extraPhrases.length && (pState === 'opening' || pState === 'open' || pState === 'closing') ? (
                    <div
                      className={'eg-extra-collapse' + (pState === 'open' ? ' open' : '')}
                      aria-hidden={pState === 'open' ? 'false' : 'true'}
                    >
                      <div className="eg-extra-inner">
                        <div className="eg-sents eg-extra-sents">
                          {extraPhrases.map((p, idx) => {
                            const animCls = pState === 'closing' ? ' is-leave' : ' is-enter'
                            const animStyle =
                              pState === 'closing'
                                ? { '--ri': Math.min(extraPhrases.length - 1 - idx, 8) }
                                : { '--i': Math.min(idx, 12) }
                            return renderPhraseRow(p, 'pe' + idx, animCls, animStyle)
                          })}
                        </div>
                      </div>
                    </div>
                  ) : null}
                  {renderMoreBtn(pKey, allPhrases.length, PHRASE_LIMIT, pState)}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
      {totalPages > 1 ? (
        <div className="eg-pager" role="navigation" aria-label="学习记录分页">
          <button type="button" className="eg-pagebtn" disabled={safePage <= 1} onClick={() => onGoPage(safePage - 1)}>
            ‹ 上一页
          </button>
          {pageItems.map((it, i) =>
            it === '...' ? (
              <span className="eg-page-dots" key={'dots-' + i}>
                …
              </span>
            ) : (
              <button
                type="button"
                key={it}
                className={'eg-pagebtn' + (it === safePage ? ' active' : '')}
                aria-current={it === safePage ? 'page' : undefined}
                onClick={() => onGoPage(it)}
              >
                {String(it)}
              </button>
            ),
          )}
          <button
            type="button"
            className="eg-pagebtn"
            disabled={safePage >= totalPages}
            onClick={() => onGoPage(safePage + 1)}
          >
            下一页 ›
          </button>
        </div>
      ) : null}
    </div>
  )
}
