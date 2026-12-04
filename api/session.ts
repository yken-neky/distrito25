import { handleApi } from './_lib/core'
import { sendApiResponse, toApiRequest } from './_lib/vercel'

// GET    /api/session → ¿hay sesión abierta?
// POST   /api/session → entrar con la contraseña
// DELETE /api/session → salir
export default async function handler(req: Parameters<typeof toApiRequest>[0], res: Parameters<typeof sendApiResponse>[0]) {
  sendApiResponse(res, await handleApi(toApiRequest(req)))
}
