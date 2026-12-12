import { readBody, sendBinary, sendJson } from '#host/http.js'

export function createTtsRoutes({ tts }) {
  return [
    {
      method: 'POST',
      path: '/tts',
      handler: async ({ req, res }) => {
        const body = await readBody(req)
        const result = await tts.synthesize(body || {})
        return sendBinary(res, 200, result.buffer, result.contentType, {
          'cache-control': 'private, no-store',
          'x-tts-engine': result.engine,
          'x-tts-accent': result.accent,
          'x-tts-rate': result.rate,
        })
      },
    },
    {
      method: 'GET',
      path: '/tts/cache',
      handler: ({ res }) => sendJson(res, 200, tts.getCacheStats()),
    },
    {
      method: 'POST',
      path: '/tts/cache/clear',
      handler: ({ res }) => sendJson(res, 200, tts.clearCache()),
    },
  ]
}
