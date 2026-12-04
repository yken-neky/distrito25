import { handleApi } from '../_lib/core'
import { serve } from '../_lib/vercel'

// POST /api/upload → sube una variante ya redimensionada de la foto (requiere sesión)
export default serve(handleApi)
