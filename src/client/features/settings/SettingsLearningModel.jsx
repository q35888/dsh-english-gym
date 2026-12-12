import React, { useEffect, useState } from 'react'
import { SegmentedChoice } from '#client/components/SegmentedChoice.jsx'
import { api } from '#client/core/api.js'

const MODES = [
  { id: 'system', label: '跟随系统' },
  { id: 'custom', label: '独立模型' },
]

function useCatalog(path, key, revision) {
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    const { signal } = controller
    api(path, { signal }).then(
      (data) => {
        if (!signal.aborted) setResult({ path, revision, items: data[key] || [] })
      },
      (error) => {
        if (!signal.aborted) setResult({ path, revision, items: [], error: error.message })
      },
    )
    return () => controller.abort()
  }, [path, key, revision])
  // 切换供应商时，即使上个请求迟到，也不能让旧模型进入新选项。
  if (path && result?.path === path && result.revision === revision) return result
  return { items: [], loading: Boolean(path) }
}

function ModelSelect({ label, value, list, disabled, placeholder, onChange }) {
  const selected = list.items.find((item) => item.id === value)
  return (
    <label className="eg-model-field">
      <span className="eg-sub-title">{label}</span>
      <select
        aria-label={label}
        value={value}
        title={selected?.name || value || placeholder}
        disabled={disabled || !list.items.length}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="" disabled>{list.loading ? '加载中…' : placeholder}</option>
        {value && !selected ? <option value={value} disabled>{value}</option> : null}
        {list.items.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
      </select>
    </label>
  )
}

export function SettingsLearningModel({ value, onSave }) {
  const [draft, setDraft] = useState(null)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  const [revision, setRevision] = useState(0)
  const custom = Boolean(value || draft)
  const provider = draft?.provider ?? value?.provider ?? ''
  const model = draft?.model ?? (provider === value?.provider ? value.model : '')
  const providers = useCatalog(custom ? '/models' : '', 'providers', revision)
  const known = providers.items.some((item) => item.id === provider)
  const models = useCatalog(known ? '/models?provider=' + encodeURIComponent(provider) : '', 'models', revision)

  async function apply(next) {
    setFailed(false)
    setSaving(true)
    setDraft(next)
    // 供应商和模型必须一起提交；只有宿主确认后，才把选择视为已生效。
    const ok = await onSave({ learningModel: next }, false)
    setFailed(!ok)
    setDraft(null)
    setSaving(false)
  }

  function changeMode(mode) {
    setFailed(false)
    if (mode === 'system') {
      if (value) return apply(null)
      setDraft(null)
    } else if (!custom) {
      setRevision((n) => n + 1)
      setDraft({ provider: '' })
    }
  }

  let issue = providers.error || models.error
  if (custom && !issue && !providers.loading && !models.loading) {
    if (!providers.items.length) issue = '暂无可用供应商'
    else if (provider && !known) issue = '原供应商不可用，请重新选择'
    else if (provider && !models.items.length) issue = '该供应商暂无文本模型'
    else if (model && !models.items.some((item) => item.id === model)) issue = '原模型不可用，请重新选择'
  }

  return (
    <div className="eg-setting-row eg-learning-model" role="group" aria-label="学习模型">
      <div className="eg-setting-title">学习模型</div>
      <SegmentedChoice className="eg-model-modes" items={MODES} value={custom ? 'custom' : 'system'}
        disabled={saving} showDetail={false} onSelect={changeMode} />
      {custom ? (
        <div className="eg-model-fields">
          <ModelSelect label="供应商" value={provider} list={providers} disabled={saving} placeholder="选择供应商"
            onChange={(id) => { setFailed(false); setDraft({ provider: id }) }} />
          <ModelSelect label="模型" value={model} list={models} disabled={saving} placeholder="选择模型"
            onChange={(id) => apply({ provider, model: id })} />
        </div>
      ) : null}
      <div role="status" className="eg-model-status">
        {saving ? '保存中…' : failed ? '保存失败，已恢复原设置' : issue ? (
          <>{issue}<button type="button" onClick={() => setRevision((n) => n + 1)}>刷新</button></>
        ) : custom && !model ? (value ? '当前仍用 ' + value.model : '选定模型前仍跟随系统') : null}
      </div>
    </div>
  )
}
