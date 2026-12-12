import React from 'react'
import { useSharedSelector } from '#client/core/store.js'
import { playTts, playTtsSequence, useTtsState } from '#client/core/tts.js'

/** 极简线性喇叭图标，支持静止、加载、声波播放与静音状态。 */
export function SpeakIcon({ status = 'idle', muted = false, size = 13 }) {
  if (muted) {
    return (
      <svg className="eg-spk-svg" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2.5 6.2h2.6l3.3-2.9v9.4L5.1 9.8H2.5a.8.8 0 0 1-.8-.8V7a.8.8 0 0 1 .8-.8Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path d="M11 6.2l3.2 3.6M14.2 6.2L11 9.8" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg
      className={'eg-spk-svg' + (status === 'playing' ? ' is-playing' : '') + (status === 'loading' ? ' is-loading' : '')}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 6.2h2.6l3.3-2.9v9.4L5.1 9.8H2.5a.8.8 0 0 1-.8-.8V7a.8.8 0 0 1 .8-.8Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        className="eg-spk-w1"
        d="M10.7 5.7a3.3 3.3 0 0 1 0 4.6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        className="eg-spk-w2"
        d="M12.7 3.8a5.9 5.9 0 0 1 0 8.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * 统一的语音朗读按钮：
 * - variant="icon"：紧凑小图标（例句、听写、弹窗词条、历史记录）
 * - variant="pill"：带短标签的轻胶囊（口语伴随、参考译文、听全文）
 * - variant="mini"：极小图标（核心表达 chip 内）
 */
export function SpeakButton({
  speakKey = '',
  text = '',
  wordId = '',
  content = 'word',
  items = null,
  accent = '',
  rate = '',
  label = '',
  playingLabel = '',
  variant = 'icon',
  title = '',
  ariaLabel = '',
  className = '',
  tabIndex,
  alwaysShow = false,
  force = false,
  iconSize,
}) {
  const ttsEnabled = useSharedSelector((s) => !(s.settings && s.settings.ttsEnabled === false))
  const ttsState = useTtsState()

  if (!alwaysShow && !ttsEnabled) return null
  const hasSeq = Array.isArray(items) && items.length > 0
  if (!hasSeq && !text && !wordId) return null

  const resolvedKey =
    speakKey || `${hasSeq ? 'seq' : wordId ? 'wid' : 'txt'}:${accent || 'def'}:${rate || 'def'}:${wordId || (hasSeq ? items[0].slice(0, 24) : text.slice(0, 48))}`
  const isActive = ttsState.activeKey === resolvedKey
  const status = isActive ? ttsState.status : 'idle'
  const isPlaying = status === 'playing'
  const isLoading = status === 'loading'
  const isError = status === 'error'

  const handleClick = (e) => {
    e.stopPropagation()
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur()
    if (hasSeq) {
      playTtsSequence({ key: resolvedKey, items, accent, rate, force })
    } else {
      playTts({ key: resolvedKey, text, wordId, content, accent, rate, force })
    }
  }

  const size = iconSize || (variant === 'mini' ? 11.5 : variant === 'pill' ? 12.5 : 13.5)
  const displayLabel = isPlaying ? playingLabel || label : label
  const resolvedTitle = isError
    ? ttsState.error || '朗读失败，点此重试'
    : isPlaying
      ? '停止朗读'
      : isLoading
        ? '正在生成语音…'
        : title || (rate === 'slow' ? '慢速跟读' : '朗读')

  return (
    <button
      type="button"
      className={
        'eg-spk eg-spk-' +
        variant +
        (isPlaying ? ' is-playing' : '') +
        (isLoading ? ' is-loading' : '') +
        (isError ? ' is-error' : '') +
        (className ? ' ' + className : '')
      }
      title={resolvedTitle}
      aria-label={isPlaying ? '停止朗读' : isLoading ? '取消朗读' : ariaLabel || resolvedTitle}
      aria-pressed={isPlaying ? 'true' : 'false'}
      tabIndex={tabIndex}
      onClick={handleClick}
    >
      {isLoading ? <span className="eg-spin eg-spk-spin" aria-hidden="true" /> : <SpeakIcon status={status} size={size} />}
      {displayLabel ? <span className="eg-spk-lbl">{displayLabel}</span> : null}
    </button>
  )
}
