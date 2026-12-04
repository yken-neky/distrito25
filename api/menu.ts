import { handleApi } from './_lib/core'
import { sendApiResponse, toApiRequest } from './_lib/vercel'

// GET  /api/menu → carta publicada (JSON)
// PUT  /api/menu → guarda la carta (requiere sesión)
export default async function handler(req: Parameters<typeof toApiRequest>[0], res: Parameters<typeof sendApiResponse>[0]) {
  sendApiResponse(res, await handleApi(toApiRequest(req)))
}
