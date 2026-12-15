import React, { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '#client/core/api.js'
import { useIsoLayoutEffect, useScrollFade } from '#client/core/hooks.js'
import { useStyle } from '#client/core/style.js'
import { refreshStats, shallowEqual, store, useSharedSelector } from '#client/core/store.js'
import { stopTts, useTtsState } from '#client/core/tts.js'
import { prefersReducedMotion } from '#client/components/motion.js'
import { Confetti } from '#client/components/Confetti.jsx'
import { SpeakIcon } from '#client/components/SpeakButton.jsx'
import { useBoardGeom } from './useBoardGeom.js'
import { usePhraseDrill } from '#client/features/phrase/usePhraseDrill.js'
import { usePhraseChunk } from '#client/features/phrase/usePhraseChunk.js'
import { PhraseModeBar } from '#client/features/phrase/PhraseModeBar.jsx'
import { PhraseChunkView } from '#client/features/phrase/PhraseChunkView.jsx'
import { PhraseView } from '#client/features/phrase/PhraseView.jsx'
import { WordView } from '#client/features/word/WordView.jsx'
import { useReport } from '#client/features/report/useReport.js'
import { ReportView } from '#client/features/report/ReportView.jsx'
import { CoachView } from '#client/features/coach/CoachView.jsx'
import { DashboardView, invalidateDashboardCache } from '#client/features/dashboard/DashboardView.jsx'
import { SettingsView } from '#client/features/settings/SettingsView.jsx'
import { useLookup } from '#client/features/lookup/useLookup.js'
import { LookupPopover } from '#client/features/lookup/LookupPopover.jsx'

const PHRASE_MODE_KEY = 'eg-phrase-mode'

function readInitialPhraseMode() {
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(PHRASE_MODE_KEY) : ''
    return saved === 'context' ? 'context' : 'chunk'
  } catch {
    return 'chunk'
  }
}

const TABS = [
  { id: 'word', label: '单词训练' },
  { id: 'drill', label: '短语训练' },
  { id: 'coach', label: '口语伴随' },
  { id: 'report', label: '今日文章' },
  { id: 'dashboard', label: '看板' },
  { id: 'settings', label: '设置' },
]

export function EnglishGymBoard() {
  useStyle()
  const {
    open,
    burst,
    wordModeRequest,
    openCoachRequest,
    openWeeklyRequest,
    sessionId,
    wordBankRev,
    reviewCount,
    liveCoachOn,
    coachUnread,
    coachAnalyzing,
    weeklyUnread,
    weeklyGenerating,
    ttsEnabled,
    wordBankId,
  } = useSharedSelector(
    (s) => ({
      open: s.open,
      burst: s.burst || 0,
      wordModeRequest: s.wordModeRequest,
      openCoachRequest: s.openCoachRequest,
      openWeeklyRequest: s.openWeeklyRequest,
      sessionId: s.sessionId,
      wordBankRev: s.wordBankRev,
      reviewCount: Number(s.stats && s.stats.reviewCount) || 0,
      liveCoachOn: Boolean(s.settings && s.settings.liveCoach),
      coachUnread: Number(s.coach && s.coach.unread) || 0,
      coachAnalyzing: Boolean(s.coach && s.coach.analyzing),
      weeklyUnread: Number(s.weekly && s.weekly.unread) || 0,
      weeklyGenerating: Boolean(s.weekly && s.weekly.generating),
      ttsEnabled: !(s.settings && s.settings.ttsEnabled === false),
      wordBankId: (s.settings && s.settings.wordBankId) || '',
    }),
    shallowEqual,
  )
  const ttsState = useTtsState()
  const [tab, setTab] = useState('word')
  const [phraseMode, setPhraseModeState] = useState(readInitialPhraseMode)
  const [mounted, setMounted] = useState(open)
  const [closing, setClosing] = useState(false)
  const tabsRef = useRef(null)
  const tabRefs = useRef({})
  const panelRef = useRef(null)
  const bodyRef = useRef(null)
  const prevTabRef = useRef(tab)
  const tabDirRef = useRef('none')
  const [slider, setSlider] = useState({ left: 0, width: 0, ready: false })
  const [confettiKey, setConfettiKey] = useState(0)
  const lastBurstRef = useRef(burst)
  const lastWordReqTickRef = useRef(0)
  const lastCoachReqTickRef = useRef(0)
  const lastWeeklyReqTickRef = useRef(0)
  const settingsLoadedRef = useRef(false)

  const selectTab = useCallback((nextId) => {
    stopTts()
    const prevIdx = TABS.findIndex((item) => item.id === prevTabRef.current)
    const nextIdx = TABS.findIndex((item) => item.id === nextId)
    tabDirRef.current =
      prevIdx >= 0 && nextIdx >= 0 && prevIdx !== nextIdx ? (nextIdx > prevIdx ? 'next' : 'prev') : 'none'
    prevTabRef.current = nextId
    setTab(nextId)
  }, [])

  const toggleMute = useCallback(
    (e) => {
      if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur()
      const next = !ttsEnabled
      if (!next) stopTts()
      store.setSettings({ ttsEnabled: next })
      api('/settings', {
        method: 'POST',
        body: JSON.stringify({ ttsEnabled: next }),
      }).catch(() => {})
    },
    [ttsEnabled],
  )

  const {
    geom,
    dragging,
    resizing,
    onPanelDown,
    onPanelMove,
    onPanelUp,
    onResizeDown,
    onResizeMove,
    onResizeUp,
  } = useBoardGeom(open)

  const tabsFade = useScrollFade(
    tabsRef,
    [mounted, geom.w, reviewCount, liveCoachOn, coachUnread, coachAnalyzing, weeklyUnread, weeklyGenerating],
    'x',
  )

  const drill = usePhraseDrill({ open, active: tab === 'drill' && phraseMode === 'context' })
  const chunkDrill = usePhraseChunk({ open, active: tab === 'drill' && phraseMode === 'chunk' })
  const dailyReport = useReport({ open, active: tab === 'report' })
  const { lookup, openLookup, closeLookup, explainInContext, retryLookup } = useLookup({
    open,
    mounted,
    tab,
    bankRev: wordBankRev,
    panelRef,
    bodyRef,
    bankId: wordBankId,
  })

  const switchPhraseMode = useCallback((nextMode) => {
    const normalized = nextMode === 'context' ? 'context' : 'chunk'
    if (normalized === phraseMode) return
    stopTts()
    setPhraseModeState(normalized)
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(PHRASE_MODE_KEY, normalized)
    } catch {
      /* ignore */
    }
  }, [phraseMode])

  useEffect(() => {
    if (open) {
      setMounted(true)
      setClosing(false)
      return undefined
    }
    stopTts()
    if (!mounted) return undefined
    if (prefersReducedMotion()) {
      setMounted(false)
      setClosing(false)
      return undefined
    }
    setClosing(true)
    const timer = setTimeout(() => {
      setMounted(false)
      setClosing(false)
    }, 145)
    return () => clearTimeout(timer)
  }, [open, mounted])

  useIsoLayoutEffect(() => {
    if (!mounted) return undefined
    const measure = () => {
      const el = tabRefs.current && tabRefs.current[tab]
      if (!el) return
      const pad = Math.min(5, Math.floor(el.offsetWidth * 0.16))
      const left = el.offsetLeft + pad
      const width = Math.max(14, el.offsetWidth - pad * 2)
      setSlider((prev) => (prev.ready && prev.left === left && prev.width === width ? prev : { left, width, ready: true }))
    }
    measure()
    const raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(measure) : 0
    let ro = null
    if (typeof ResizeObserver === 'function' && tabsRef.current) {
      ro = new ResizeObserver(measure)
      ro.observe(tabsRef.current)
    }
    return () => {
      if (raf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(raf)
      if (ro) ro.disconnect()
    }
  }, [tab, mounted, geom.w, reviewCount, liveCoachOn, coachUnread, coachAnalyzing, weeklyUnread, weeklyGenerating])

  useIsoLayoutEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0
  }, [tab])

  // Load persisted settings as soon as the board opens so the celebration
  // switch applies before the user answers anything.
  useEffect(() => {
    if (!open || settingsLoadedRef.current) return
    settingsLoadedRef.current = true
    api('/settings')
      .then((result) => store.setSettings(result.settings))
      .catch(() => {
        settingsLoadedRef.current = false
      })
  }, [open])

  // Consume each celebrate() event once.  Keeping the burst counter in the
  // store is useful for the pill, but the board must not replay the
  // animation merely because the host re-mounted the overlay (e.g. after
  // the window is resized).
  useEffect(() => {
    if (!burst || burst === lastBurstRef.current) return
    lastBurstRef.current = burst
    setConfettiKey(burst)
    const timer = setTimeout(() => setConfettiKey(0), 1400)
    return () => clearTimeout(timer)
  }, [burst])

  useEffect(() => {
    const req = wordModeRequest
    if (!req || !req.tick || req.tick === lastWordReqTickRef.current) return
    lastWordReqTickRef.current = req.tick
    selectTab('word')
  }, [wordModeRequest, selectTab])

  useEffect(() => {
    const req = openCoachRequest
    if (!req || !req.tick || req.tick === lastCoachReqTickRef.current) return
    lastCoachReqTickRef.current = req.tick
    selectTab('coach')
  }, [openCoachRequest, selectTab])

  useEffect(() => {
    const req = openWeeklyRequest
    if (!req || !req.tick || req.tick === lastWeeklyReqTickRef.current) return
    lastWeeklyReqTickRef.current = req.tick
    selectTab('dashboard')
  }, [openWeeklyRequest, selectTab])

  useEffect(() => {
    if (open || !store.stats) refreshStats()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.isComposing || e.keyCode === 229) return
      if (e.key === 'Escape' && !e.defaultPrevented) store.setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!mounted) return null

  return (
    <div
      ref={panelRef}
      className={
        'eg-panel' +
        (closing ? ' is-closing' : '') +
        (dragging ? ' is-dragging' : '') +
        (resizing ? ' is-resizing' : '')
      }
      role="dialog"
      aria-label="English Gym"
      style={{ left: geom.x, top: geom.y, width: geom.w, height: geom.h }}
      onPointerDown={onPanelDown}
      onPointerMove={onPanelMove}
      onPointerUp={onPanelUp}
      onPointerCancel={onPanelUp}
    >
      <div className="eg-head">
        <span className="eg-grip" aria-hidden="true">
          ⠿
        </span>
        <div
          ref={tabsRef}
          className={
            'eg-tabs' +
            (slider.ready ? ' has-slider' : '') +
            (tabsFade.left ? ' has-fade-left' : '') +
            (tabsFade.right ? ' has-fade-right' : '')
          }
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[t.id] = el
              }}
              className={'eg-tab' + (tab === t.id ? ' active' : '')}
              onClick={() => selectTab(t.id)}
            >
              <span>{t.label}</span>
              {t.id === 'word' && reviewCount > 0 ? (
                <span className="eg-tab-badge" aria-label={'待复习 ' + reviewCount + ' 词'}>
                  {reviewCount > 99 ? '99+' : reviewCount}
                </span>
              ) : null}
              {t.id === 'coach' && liveCoachOn && (coachAnalyzing || coachUnread > 0) ? (
                <i className={'eg-tab-dot' + (coachAnalyzing ? ' is-pulse' : '')} aria-hidden="true" />
              ) : null}
              {t.id === 'dashboard' && (weeklyGenerating || weeklyUnread > 0) ? (
                <i className={'eg-tab-dot' + (weeklyGenerating ? ' is-pulse' : '')} aria-hidden="true" />
              ) : null}
            </button>
          ))}
          {slider.ready ? (
            <span
              className="eg-tab-indicator"
              aria-hidden="true"
              style={{ transform: 'translateX(' + slider.left + 'px)', width: slider.width + 'px' }}
            />
          ) : null}
        </div>
        <div className="eg-head-right">
          <button
            type="button"
            className={'eg-head-mute' + (ttsEnabled ? '' : ' is-muted')}
            onClick={toggleMute}
            aria-pressed={!ttsEnabled ? 'true' : 'false'}
            aria-label={ttsEnabled ? '静音（关闭语音朗读）' : '开启语音朗读'}
            title={ttsEnabled ? '点击静音（关闭语音朗读）' : '已静音，点击恢复语音朗读'}
          >
            <SpeakIcon
              muted={!ttsEnabled}
              status={ttsEnabled && ttsState.status === 'playing' ? 'playing' : 'idle'}
              size={14}
            />
          </button>
          <button className="eg-close" onClick={() => store.setOpen(false)} title="收起">
            ✕
          </button>
        </div>
      </div>
      <div className="eg-body" ref={bodyRef}>
        <div className="eg-view" key={tab} data-dir={tabDirRef.current}>
          {tab === 'drill' ? (
            <div className="eg-drill">
              <PhraseModeBar
                mode={phraseMode}
                onSwitchMode={switchPhraseMode}
              />
              {phraseMode === 'chunk' ? (
                <PhraseChunkView
                  chunkDrill={chunkDrill}
                  open={open}
                  active={tab === 'drill' && phraseMode === 'chunk'}
                />
              ) : (
                <PhraseView
                  key={drill.card ? (drill.card.turnKey || drill.card.id) : drill.feedback ? 'fb' : 'loading'}
                  open={open}
                  card={drill.card}
                  answer={drill.answer}
                  setAnswer={drill.setAnswer}
                  submittedAnswer={drill.submittedAnswer}
                  feedback={drill.feedback}
                  attempt={drill.attempt}
                  prevScore={drill.prevScore}
                  retryFocusTick={drill.retryFocusTick}
                  busy={drill.busy}
                  streaming={drill.streaming}
                  error={drill.error}
                  onSubmit={drill.submit}
                  onRetry={drill.retry}
                  onNext={drill.next}
                />
              )}
            </div>
          ) : tab === 'word' ? (
            <WordView key="word" open={open} bankRev={wordBankRev} />
          ) : tab === 'coach' ? (
            <CoachView open={open} active={tab === 'coach'} sessionId={sessionId} />
          ) : tab === 'report' ? (
            <ReportView
              report={dailyReport.report}
              loading={dailyReport.loading}
              enriching={dailyReport.enriching}
              enrichError={dailyReport.enrichError}
              error={dailyReport.error}
              activeTermId={lookup && lookup.highlightItem ? lookup.highlightItem.word : null}
              onWordLookup={openLookup}
              onRefresh={() => dailyReport.refresh(true)}
              onRetryEnrich={dailyReport.retryEnrich}
            />
          ) : tab === 'dashboard' ? (
            <DashboardView key="dashboard" open={open} active={tab === 'dashboard'} />
          ) : (
            <SettingsView
              onPhraseConfigChange={drill.reset}
              onReportConfigChange={dailyReport.invalidate}
              onOpenWeekly={() => store.openWeekly()}
              onWordBankChange={() => {
                store.notifyWordBankChanged()
                drill.reset()
                dailyReport.invalidate()
              }}
              onDataCleared={({ range, clearMemory } = {}) => {
                store.notifyDataCleared()
                invalidateDashboardCache()
                store.bumpCoachRev()
                store.bumpWeeklyRev()
                if (clearMemory || range === 'all') {
                  store.notifyWordBankChanged()
                  chunkDrill.reset()
                }
                if (range === 'all') {
                  drill.reset()
                  dailyReport.invalidate()
                }
                refreshStats()
              }}
              onTopicChange={() => {
                drill.reset()
                dailyReport.invalidate()
              }}
            />
          )}
        </div>
      </div>
      <LookupPopover
        lookup={lookup}
        panelRef={panelRef}
        bodyRef={bodyRef}
        onClose={closeLookup}
        onExplainContext={explainInContext}
        onRetry={retryLookup}
      />
      {confettiKey ? <Confetti key={confettiKey} /> : null}
      <div
        className="eg-resize"
        onPointerDown={onResizeDown}
        onPointerMove={onResizeMove}
        onPointerUp={onResizeUp}
        onPointerCancel={onResizeUp}
        title="拖动缩放"
      />
    </div>
  )
}
