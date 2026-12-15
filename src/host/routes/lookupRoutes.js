import { readBody, sendJson } from '#host/http.js'

export function createLookupRoutes({ lookup }) {
  return [
    {
      method: 'POST',
      path: '/lookup',
      handler: async ({ req, res }) => {
        const body = await readBody(req)
        return sendJson(
          res,
          200,
          lookup.lookupLocal({
            text: body && body.text,
            bankId: body && body.bankId,
          }),
        )
      },
    },
    {
      method: 'POST',
      path: '/lookup/context',
      handler: async ({ req, res }) => {
        const body = await readBody(req)
        const ac = new AbortController()
        // 客户端提前断开（如关闭浮层或切到别的词）时，立即中止在途模型调用。
        const onClose = () => {
          if (!res.writableEnded) ac.abort()
        }
        res.on('close', onClose)
        try {
          const result = await lookup.lookupContext({
            text: body && body.text,
            context: body && body.context,
            bankId: body && body.bankId,
            signal: ac.signal,
          })
          if (!res.writableEnded) sendJson(res, 200, result)
        } catch (err) {
          if (ac.signal.aborted && !res.writableEnded) return
          throw err
        } finally {
          if (typeof res.off === 'function') res.off('close', onClose)
          else if (typeof res.removeListener === 'function') res.removeListener('close', onClose)
        }
      },
    },
  ]
}
