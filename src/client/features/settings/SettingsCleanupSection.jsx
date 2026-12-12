import React, { useEffect, useRef, useState } from 'react'
import { CLEANUP_RANGES } from '#shared/constants.js'
import { api } from '#client/core/api.js'
import { store } from '#client/core/store.js'
import { clearTtsMemoryCache, stopTts } from '#client/core/tts.js'
import { prefersReducedMotion } from '#client/components/motion.js'

function formatBytes(bytes) {
  const n = Number(bytes) || 0
  if (n < 1024) return n + ' B'
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB'
  return (n / (1024 * 1024)).toFixed(1) + ' MB'
}

export function SettingsCleanupSection({ onDataCleared, onError }) {
  const [cleanRange, setCleanRange] = useState('30d')
  const [clearMemory, setClearMemory] = useState(false)
  const [cleanPreview, setCleanPreview] = useState(null)
  const [displayPreview, setDisplayPreview] = useState(null)
  const [cleanBusy, setCleanBusy] = useState(false)
  const [cleanNotice, setCleanNotice] = useState('')
  const [ttsCache, setTtsCache] = useState(null)
  const [ttsCacheBusy, setTtsCacheBusy] = useState(false)
  const previewClearTimerRef = useRef(null)

  useEffect(() => {
    let alive = true
    api('/tts/cache')
      .then((res) => {
        if (alive && res && typeof res === 'object') setTtsCache(res)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  const clearTtsCache = async () => {
    if (ttsCacheBusy) return
    setTtsCacheBusy(true)
    onError('')
    try {
      stopTts()
      clearTtsMemoryCache()
      const res = await api('/tts/cache/clear', { method: 'POST', body: JSON.stringify({}) })
      setTtsCache({ files: 0, bytes: 0 })
      setCleanNotice(
        res && res.removedFiles
          ? `已清理 ${res.removedFiles} 条语音缓存（${formatBytes(res.removedBytes)}）`
          : '本地暂无可清理的语音缓存',
      )
    } catch (e) {
      onError((e && e.message) || '清理语音缓存失败')
    } finally {
      setTtsCacheBusy(false)
    }
  }

  useEffect(() => {
    clearTimeout(previewClearTimerRef.current)
    if (cleanPreview) {
      setDisplayPreview(cleanPreview)
      return undefined
    }
    if (prefersReducedMotion()) {
      setDisplayPreview(null)
      return undefined
    }
    previewClearTimerRef.current = setTimeout(() => setDisplayPreview(null), 240)
    return () => clearTimeout(previewClearTimerRef.current)
  }, [cleanPreview])

  useEffect(() => () => clearTimeout(previewClearTimerRef.current), [])

  const startCleanupPreview = async () => {
    if (cleanBusy) return
    setCleanBusy(true)
    onError('')
    setCleanNotice('')
    try {
      const preview = await api('/data/preview', {
        method: 'POST',
        body: JSON.stringify({ range: cleanRange, clearMemory }),
      })
      setCleanPreview(preview)
    } catch (e) {
      onError(e.message || '统计可清理数据失败')
    } finally {
      setCleanBusy(false)
    }
  }

  const confirmCleanup = async () => {
    if (cleanBusy) return
    setCleanBusy(true)
    onError('')
    try {
      const res = await api('/data/clear', {
        method: 'POST',
        body: JSON.stringify({ range: cleanRange, clearMemory }),
      })
      if (res.summary) store.setStats(res.summary)
      setCleanPreview(null)
      const rm = (res && res.removed) || {}
      const parts = []
      if (rm.recordDays) parts.push(rm.recordDays + ' 天学习记录')
      if (rm.reports) parts.push(rm.reports + ' 篇缓存文章')
      if (rm.coachEntries) parts.push(rm.coachEntries + ' 条口语实战记录')
      if (rm.weeklyReports) parts.push(rm.weeklyReports + ' 份学习周报')
      if (rm.memoryWords) parts.push(rm.memoryWords + ' 个单词记忆进度')
      if (rm.memoryChunks) parts.push(rm.memoryChunks + ' 条语块记忆进度')
      setCleanNotice(parts.length ? '已清理：' + parts.join('、') : '已清理完成')
      if (typeof onDataCleared === 'function') onDataCleared({ range: cleanRange, clearMemory })
    } catch (e) {
      onError(e.message || '清理数据失败')
    } finally {
      setCleanBusy(false)
    }
  }

  const activePreview = cleanPreview || displayPreview
  const totalItems = activePreview
    ? (activePreview.recordDays || 0) +
      (activePreview.reports || 0) +
      (activePreview.coachEntries || 0) +
      (activePreview.weeklyReports || 0) +
      (activePreview.memoryWords || 0) +
      (activePreview.memoryChunks || 0)
    : 0
  const rangeObj = activePreview ? CLEANUP_RANGES.find((r) => r.id === activePreview.range) : null
  const summaryParts = []
  if (activePreview) {
    if (activePreview.recordDays) summaryParts.push(activePreview.recordDays + ' 天学习记录')
    if (activePreview.reports) summaryParts.push(activePreview.reports + ' 篇缓存文章')
    if (activePreview.coachEntries) summaryParts.push(activePreview.coachEntries + ' 条口语实战记录')
    if (activePreview.weeklyReports) summaryParts.push(activePreview.weeklyReports + ' 份学习周报')
    if (activePreview.memoryWords) summaryParts.push(activePreview.memoryWords + ' 个单词记忆进度')
    if (activePreview.memoryChunks) summaryParts.push(activePreview.memoryChunks + ' 条语块记忆进度')
  }

  return (
    <div className="eg-setting-section">
      <div className="eg-section-head">
        <div className="eg-section-label">数据管理</div>
      </div>
      <div className="eg-setting-card">
        <div className="eg-setting-row">
          <div className="eg-setting-desc eg-lead">
            按时间清理历史学习记录与文章缓存；不会删除你的偏好设置和自定义词库。
          </div>
          <div className="eg-clean-ranges">
            {CLEANUP_RANGES.map((item) => (
              <button
                type="button"
                key={item.id}
                className={
                  'eg-clean-range' + (item.id === cleanRange ? ' active' : '') + (item.id === 'all' ? ' is-danger' : '')
                }
                aria-pressed={item.id === cleanRange ? 'true' : 'false'}
                disabled={cleanBusy}
                onClick={() => {
                  setCleanRange(item.id)
                  setCleanPreview(null)
                  setCleanNotice('')
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="eg-clean-foot">
            <label className="eg-clean-check">
              <input
                type="checkbox"
                checked={clearMemory}
                disabled={cleanBusy}
                onChange={(e) => {
                  setClearMemory(e.target.checked)
                  setCleanPreview(null)
                  setCleanNotice('')
                }}
              />
              <span>同时清除对应时间段内学习中的记忆进度（已掌握单词仅在「全部记录」时清除）</span>
            </label>
            {!cleanPreview ? (
              <button type="button" className="eg-btn danger" disabled={cleanBusy} onClick={startCleanupPreview}>
                {cleanBusy ? '统计中…' : '清理数据'}
              </button>
            ) : null}
          </div>
          <div
            className={'eg-collapse eg-clean-confirm-collapse' + (cleanPreview ? ' open' : '')}
            aria-hidden={cleanPreview ? 'false' : 'true'}
          >
            <div className="eg-collapse-inner">
              {activePreview ? (
                <div className="eg-clean-confirm">
                  <div className="eg-clean-confirm-text">
                    {totalItems > 0
                      ? '将清除「' +
                        (rangeObj ? rangeObj.label : activePreview.range) +
                        '」范围内：' +
                        summaryParts.join('、') +
                        '，操作不可恢复。'
                      : '所选范围内暂无可清理的学习记录或缓存文章。'}
                  </div>
                  <div className="eg-clean-confirm-actions">
                    <button
                      type="button"
                      className="eg-btn"
                      tabIndex={cleanPreview ? undefined : -1}
                      disabled={cleanBusy}
                      onClick={() => setCleanPreview(null)}
                    >
                      取消
                    </button>
                    {totalItems > 0 ? (
                      <button
                        type="button"
                        className="eg-btn danger"
                        tabIndex={cleanPreview ? undefined : -1}
                        disabled={cleanBusy}
                        onClick={confirmCleanup}
                      >
                        {cleanBusy ? '清理中…' : '确认清理'}
                      </button>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
          {cleanNotice ? <div className="eg-notice eg-clean-notice">{cleanNotice}</div> : null}
          <div className="eg-tts-cache-row">
            <div className="eg-setting-info">
              <div className="eg-sub-title">语音缓存</div>
              <div className="eg-setting-desc">
                {ttsCache && ttsCache.files > 0
                  ? `已缓存 ${ttsCache.files} 条朗读音频（${formatBytes(ttsCache.bytes)}），清理后下次点击重新生成。`
                  : '本地暂无已缓存的朗读音频。'}
              </div>
            </div>
            <button
              type="button"
              className="eg-btn"
              disabled={ttsCacheBusy || !ttsCache || !ttsCache.files}
              onClick={clearTtsCache}
            >
              {ttsCacheBusy ? '清理中…' : '清空缓存'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
