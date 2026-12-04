import { handleApi } from '../_lib/core'
import { serve } from '../_lib/vercel'

// GET  /api/menu → carta publicada (JSON)
// PUT  /api/menu → guarda la carta (requiere sesión)
export default serve(handleApi)
