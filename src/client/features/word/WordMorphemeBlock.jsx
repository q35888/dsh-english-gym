import React, { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '#client/core/api.js'
import { useSharedSelector } from '#client/core/store.js'

const KIND_LABEL = {
  prefix: '前缀',
  root: '词根',
  suffix: '后缀',
}

const ORIGIN_LABEL = {
  latin: '拉丁',
  greek: '希腊',
  old_english: '古英语',
  french: '法语',
  germanic: '日耳曼',
}

const MAX_CACHE = 120
const morphemeCache = new Map()

function cacheKeyFor(word, bankId) {
  return String(word || '').trim().toLowerCase() + '\0' + String(bankId || '')
}

function setCachedMorpheme(key, value) {
  if (morphemeCache.size >= MAX_CACHE && !morphemeCache.has(key)) {
    const oldest = morphemeCache.keys().next().value
    if (oldest !== undefined) morphemeCache.delete(oldest)
  }
  morphemeCache.set(key, value)
}

function shortWordMeaning(meaning) {
  const raw = String(meaning || '').trim()
  if (!raw) return ''
  const first = raw.split(/[；;，,、]/)[0].replace(/^\[[^\]]*\]\s*/, '').trim()
  return first || raw
}

export function WordMorphemeBlock({ word, meaning, pos, bankId, visible = true, initialBreakdown, onToggleLayout }) {
  const key = cacheKeyFor(word, bankId)
  const autoExpand = useSharedSelector((s) => s.open && s.settings.wordAutoExpandMorpheme === true)
  // 预热命中时首屏直接展示。重新拆解过的本地结果优先于同一张学习卡的快照。
  const prepared = initialBreakdown?.morpheme?.wordKey === word?.trim().toLowerCase() ? initialBreakdown : null
  const [open, setOpen] = useState(() => Boolean(visible && word && autoExpand && (prepared || morphemeCache.has(key))))
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(() => morphemeCache.get(key) || prepared || null)
  const [error, setError] = useState('')
  const [selectedAffix, setSelectedAffix] = useState(null)
  const morphAbortRef = useRef(null)
  const familyAbortRef = useRef(null)

  const abortAll = useCallback(() => {
    if (morphAbortRef.current) {
      morphAbortRef.current.abort()
      morphAbortRef.current = null
    }
    if (familyAbortRef.current) {
      familyAbortRef.current.abort()
      familyAbortRef.current = null
    }
  }, [])

  useEffect(() => {
    if (typeof onToggleLayout === 'function') onToggleLayout()
  }, [open, loading, data, error, selectedAffix, onToggleLayout])

  const fetchMorpheme = useCallback(
    async (force = false) => {
      if (!word) return
      if (morphAbortRef.current) morphAbortRef.current.abort()
      if (familyAbortRef.current) {
        familyAbortRef.current.abort()
        familyAbortRef.current = null
      }
      const ac = new AbortController()
      morphAbortRef.current = ac
      setOpen(true)
      setLoading(true)
      setError('')
      if (force) setSelectedAffix(null)

      try {
        const res = await api('/word/morpheme', {
          method: 'POST',
          body: JSON.stringify({
            word,
            meaning: meaning || '',
            pos: pos || '',
            bankId: bankId || '',
            force,
          }),
          signal: ac.signal,
        })
        if (morphAbortRef.current !== ac || ac.signal.aborted) return
        if (!res || !res.morpheme) {
          setError('暂未生成有效拆解，请重试')
          return
        }
        const payload = { morpheme: res.morpheme, family: res.family || null }
        setCachedMorpheme(key, payload)
        setData(payload)
      } catch (e) {
        if (morphAbortRef.current !== ac || ac.signal.aborted || (e && e.name === 'AbortError')) return
        setError((e && e.message) || '构词拆解失败，请重试')
      } finally {
        if (morphAbortRef.current === ac) {
          morphAbortRef.current = null
          setLoading(false)
        }
      }
    },
    [word, meaning, pos, bankId, key],
  )

  useEffect(() => {
    // 答错后隐藏的答案也会挂载。只在拆解可见时初始化，手动收起后不随请求完成而重开。
    if (prepared && !morphemeCache.has(key)) setCachedMorpheme(key, prepared)
    const cached = morphemeCache.get(key) || null
    const expand = Boolean(visible && word && autoExpand)
    setOpen(expand)
    setLoading(false)
    setError('')
    setSelectedAffix(null)
    setData(cached)
    if (expand && !cached) fetchMorpheme()
    return abortAll
  }, [key, visible, word, autoExpand, prepared, abortAll, fetchMorpheme])

  const handleToggle = (e) => {
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur()
    if (open) {
      setOpen(false)
      return
    }
    if (loading || data?.morpheme) {
      setOpen(true)
      return
    }
    fetchMorpheme(false)
  }

  const handleRetry = (e) => {
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur()
    if (!loading) fetchMorpheme(false)
  }

  const handleForceRegen = (e) => {
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur()
    if (!loading) fetchMorpheme(true)
  }

  const toggleAffixFamily = async (part, e) => {
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur()
    if (!part || !part.affixKey || !part.kind) return
    if (selectedAffix && selectedAffix.affixKey === part.affixKey && selectedAffix.affixKind === part.kind) {
      if (familyAbortRef.current) {
        familyAbortRef.current.abort()
        familyAbortRef.current = null
      }
      setSelectedAffix(null)
      return
    }

    if (
      part.kind === 'root' &&
      data &&
      data.family &&
      data.family.affixKey === part.affixKey &&
      data.family.affixKind === 'root'
    ) {
      setSelectedAffix({
        affixKey: part.affixKey,
        affixKind: part.kind,
        loading: false,
        data: { affix: data.family.affix, words: data.family.words || [] },
        error: '',
      })
      return
    }

    if (familyAbortRef.current) familyAbortRef.current.abort()
    const ac = new AbortController()
    familyAbortRef.current = ac
    setSelectedAffix({
      affixKey: part.affixKey,
      affixKind: part.kind,
      loading: true,
      data: null,
      error: '',
    })

    try {
      const res = await api('/word/affix-family', {
        method: 'POST',
        body: JSON.stringify({
          affixKey: part.affixKey,
          affixKind: part.kind,
          bankId: bankId || '',
          excludeWord: word,
          limit: 12,
        }),
        signal: ac.signal,
      })
      if (familyAbortRef.current !== ac || ac.signal.aborted) return
      setSelectedAffix({
        affixKey: part.affixKey,
        affixKind: part.kind,
        loading: false,
        data: {
          affix: (res && res.affix) || null,
          words: res && Array.isArray(res.words) ? res.words : [],
        },
        error: '',
      })
    } catch (e) {
      if (familyAbortRef.current !== ac || ac.signal.aborted || (e && e.name === 'AbortError')) return
      setSelectedAffix({
        affixKey: part.affixKey,
        affixKind: part.kind,
        loading: false,
        data: null,
        error: (e && e.message) || '同族词加载失败',
      })
    } finally {
      if (familyAbortRef.current === ac) familyAbortRef.current = null
    }
  }

  if (!word) return null

  const morpheme = data && data.morpheme ? data.morpheme : null
  const family = data && data.family ? data.family : null
  const parts = morpheme && Array.isArray(morpheme.parts) ? morpheme.parts : []
  const metaLabel = loading ? '解析中…' : open ? '收起' : morpheme ? '展开拆解' : '拆解词根词缀'
  const isInteractive = Boolean(visible && open)

  return (
    <div className={'eg-morph' + (open ? ' is-open' : '')} data-nodrag="true">
      <button
        type="button"
        className="eg-morph-toggle"
        aria-expanded={open ? 'true' : 'false'}
        tabIndex={visible ? undefined : -1}
        onClick={handleToggle}
      >
        <span className="eg-morph-toggle-left">
          <span className="caret" aria-hidden="true">
            ▸
          </span>
          <span className="title">构词拆解</span>
        </span>
        <span className="meta">{metaLabel}</span>
      </button>

      <div className={'eg-collapse' + (open ? ' open' : '')} aria-hidden={open ? 'false' : 'true'}>
        <div className="eg-collapse-inner">
          <div className="eg-morph-body">
            {loading && !morpheme ? (
              <div className="eg-morph-loading">
                <span className="eg-spin" />
                正在拆解词根与词缀…
              </div>
            ) : error && !morpheme ? (
              <div className="eg-morph-err">
                <span>{error}</span>
                <button
                  type="button"
                  className="eg-morph-retry"
                  tabIndex={isInteractive ? undefined : -1}
                  onClick={handleRetry}
                >
                  重试
                </button>
              </div>
            ) : morpheme ? (
              <>
                {error ? (
                  <div className="eg-morph-err is-inline">
                    <span>{error}</span>
                    <button
                      type="button"
                      className="eg-morph-retry"
                      tabIndex={isInteractive ? undefined : -1}
                      onClick={handleForceRegen}
                    >
                      重试
                    </button>
                  </div>
                ) : null}

                {morpheme.splittable && parts.length > 0 ? (
                  <>
                    <div className="eg-morph-parts" role="group" aria-label="构词部件（点击查看同族词）">
                      {parts.map((part, idx) => {
                        const isActive =
                          selectedAffix &&
                          selectedAffix.affixKey === part.affixKey &&
                          selectedAffix.affixKind === part.kind
                        return (
                          <React.Fragment key={`${part.kind}-${part.affixKey}-${idx}`}>
                            {idx > 0 ? (
                              <span className="eg-morph-plus" aria-hidden="true">
                                +
                              </span>
                            ) : null}
                            <button
                              type="button"
                              className={
                                'eg-morph-part is-' + part.kind + (isActive ? ' is-active' : '')
                              }
                              aria-pressed={isActive ? 'true' : 'false'}
                              tabIndex={isInteractive ? undefined : -1}
                              title={`点击查看 ${part.affixKey}（${KIND_LABEL[part.kind] || part.kind}）同族词`}
                              onClick={(e) => toggleAffixFamily(part, e)}
                            >
                              <span className="eg-morph-part-top">
                                <span className="eg-morph-kind">{KIND_LABEL[part.kind] || part.kind}</span>
                                <span className="eg-morph-text">{part.text}</span>
                              </span>
                              {part.meaning ? <span className="eg-morph-meaning">{part.meaning}</span> : null}
                            </button>
                          </React.Fragment>
                        )
                      })}
                    </div>

                    {selectedAffix ? (
                      <div className="eg-morph-drawer">
                        <div className="eg-morph-drawer-head">
                          <div className="eg-morph-drawer-title">
                            <span className="eg-morph-drawer-key">
                              {(selectedAffix.data &&
                                selectedAffix.data.affix &&
                                selectedAffix.data.affix.display) ||
                                selectedAffix.affixKey}
                            </span>
                            <span className="eg-morph-drawer-kind">
                              {KIND_LABEL[selectedAffix.affixKind] || selectedAffix.affixKind}
                            </span>
                            {selectedAffix.data &&
                            selectedAffix.data.affix &&
                            selectedAffix.data.affix.origin ? (
                              <span className="eg-morph-drawer-origin">
                                {ORIGIN_LABEL[selectedAffix.data.affix.origin] || selectedAffix.data.affix.origin}
                              </span>
                            ) : null}
                          </div>
                          <button
                            type="button"
                            className="eg-morph-drawer-close"
                            tabIndex={isInteractive ? undefined : -1}
                            aria-label="收起词缀详情"
                            onClick={() => setSelectedAffix(null)}
                          >
                            ×
                          </button>
                        </div>

                        {selectedAffix.data &&
                        selectedAffix.data.affix &&
                        selectedAffix.data.affix.meaningZh ? (
                          <div className="eg-morph-drawer-def">
                            <span>{selectedAffix.data.affix.meaningZh}</span>
                            {selectedAffix.data.affix.note ? (
                              <span className="eg-morph-drawer-note"> · {selectedAffix.data.affix.note}</span>
                            ) : null}
                          </div>
                        ) : null}

                        {selectedAffix.loading ? (
                          <div className="eg-morph-loading is-sub">
                            <span className="eg-spin" />
                            正在查找当前词库同族词…
                          </div>
                        ) : selectedAffix.error ? (
                          <div className="eg-morph-err">{selectedAffix.error}</div>
                        ) : selectedAffix.data && selectedAffix.data.words.length > 0 ? (
                          <div className="eg-morph-chips">
                            {selectedAffix.data.words.map((item) => (
                              <span className="eg-morph-chip" key={item.wordKey}>
                                <span className="w">{item.word}</span>
                                {item.meaning ? (
                                  <span className="m">{shortWordMeaning(item.meaning)}</span>
                                ) : null}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <div className="eg-morph-drawer-empty">当前词库暂无更多已拆解的同族词</div>
                        )}
                      </div>
                    ) : null}

                    {morpheme.mnemonic ? <div className="eg-morph-mnemonic">{morpheme.mnemonic}</div> : null}
                    {morpheme.etymology ? (
                      <div className="eg-morph-etym">{'词源 · ' + morpheme.etymology}</div>
                    ) : null}

                    {!selectedAffix && family && Array.isArray(family.words) && family.words.length > 0 ? (
                      <div className="eg-morph-family">
                        <div className="eg-morph-family-lbl">{'同词根 · ' + family.affixKey}</div>
                        <div className="eg-morph-chips">
                          {family.words.map((item) => (
                            <span className="eg-morph-chip" key={item.wordKey}>
                              <span className="w">{item.word}</span>
                              {item.meaning ? (
                                <span className="m">{shortWordMeaning(item.meaning)}</span>
                              ) : null}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </>
                ) : (
                  <div className="eg-morph-native">
                    <div className="eg-morph-native-row">
                      <span className="eg-morph-native-tag">整体记忆词</span>
                      <span className="eg-morph-mnemonic">{morpheme.mnemonic || '该词无常规拉丁/希腊构词拆解。'}</span>
                    </div>
                    {morpheme.etymology ? (
                      <div className="eg-morph-etym">{'词源 · ' + morpheme.etymology}</div>
                    ) : null}
                  </div>
                )}

                <div className="eg-morph-foot">
                  <span className="eg-morph-src">
                    {morpheme.source === 'builtin' ? '内置精校' : 'AI 解析'}
                  </span>
                  <button
                    type="button"
                    className="eg-morph-regen"
                    tabIndex={isInteractive ? undefined : -1}
                    disabled={loading}
                    onClick={handleForceRegen}
                  >
                    {loading ? '生成中…' : '↻ 重新拆解'}
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
