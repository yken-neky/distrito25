import { handleApi } from '../_lib/core'
import { serve } from '../_lib/vercel'

// GET    /api/session → ¿hay sesión abierta?
// POST   /api/session → entrar con la contraseña
// DELETE /api/session → salir
export default serve(handleApi)
