import { HttpError } from '#core/errors.js'

// 模型 ID 可带斜杠，只保留精确的供应商、模型二元组，不保存目录或凭据。
export function normalizeLearningModel(value) {
  if (!value || typeof value.provider !== 'string' || typeof value.model !== 'string') return null
  const provider = value.provider.trim()
  const model = value.model.trim()
  return provider && model ? { provider, model } : null
}

async function readCatalog(load) {
  let timer
  try {
    return await Promise.race([
      load(),
      new Promise((_, reject) => { timer = setTimeout(reject, 8000) }),
    ])
  } catch {
    // 供应商异常可能包含连接信息，不直接转发给前端。
    throw new HttpError(503, '暂时无法读取模型列表')
  } finally {
    clearTimeout(timer)
  }
}

function label({ id, name }) {
  return { id, name: name || id }
}

export async function listLearningModels(ctx, provider = null) {
  const llm = ctx.get('llm')
  if (!llm?.listProviders || !llm.listModels) throw new HttpError(503, 'DSH 模型服务暂不可用')
  const providers = await readCatalog(() => llm.listProviders())
  if (provider === null) return { providers: providers.map(label) }
  if (!providers.some((p) => p.id === provider)) throw new HttpError(400, '供应商不可用，请重新选择')
  const models = await readCatalog(() => llm.listModels(provider))
  return {
    models: models.filter((m) => !m.inputModalities?.length || m.inputModalities.includes('text')).map(label),
  }
}

export async function validateLearningModel(ctx, value) {
  if (value === null) return
  const route = normalizeLearningModel(value)
  if (!route) throw new HttpError(400, '请选择供应商和模型')
  const { models } = await listLearningModels(ctx, route.provider)
  if (!models.some((m) => m.id === route.model)) throw new HttpError(400, '模型不可用，请重新选择')
}
