// Genera variantes AVIF y WebP de las fotos de public/images y un manifiesto
// con los tamaños disponibles, que <SmartImage> usa para armar el srcset.
// Si sharp no está instalado (por ejemplo en una instalación mínima), no hace
// nada: la web funciona igual con los JPEG originales.
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const publicDir = join(root, 'public')
const imagesDir = join(publicDir, 'images')
const outFile = join(root, 'src', 'generated', 'images.ts')

const WIDTHS = [320, 640, 1080]
const SOURCE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp'])
const VARIANT_RE = /-\d+\.(avif|webp)$/i

let sharp
try {
  sharp = (await import('sharp')).default
} catch {
  console.warn('[images] sharp no está disponible: se usan los originales.')
  process.exit(0)
}

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) walk(full, acc)
    else acc.push(full)
  }
  return acc
}

const files = walk(imagesDir).filter((f) => SOURCE_EXT.has(extname(f).toLowerCase()) && !VARIANT_RE.test(f))

const manifest = {}
let written = 0

for (const file of files) {
  const meta = await sharp(file).metadata()
  const width = meta.width ?? 0
  const height = meta.height ?? 0
  if (!width) continue

  const base = file.replace(/\.(jpe?g|png|webp)$/i, '')
  const variants = []

  for (const w of WIDTHS) {
    if (w >= width * 0.95) continue
    for (const [ext, options] of [
      ['avif', { quality: 50, effort: 4 }],
      ['webp', { quality: 74 }],
    ]) {
      await sharp(file).resize({ width: w, withoutEnlargement: true }).toFormat(ext, options).toFile(`${base}-${w}.${ext}`)
      written += 1
    }
    variants.push(w)
  }

  const key = '/' + relative(publicDir, file).split(sep).join('/')
  manifest[key] = { w: width, h: height, variants }
}

mkdirSync(dirname(outFile), { recursive: true })
writeFileSync(
  outFile,
  `// Generado por scripts/build-images.mjs. No editar a mano.\nexport interface ImageMeta {\n  w: number\n  h: number\n  variants: number[]\n}\n\nexport const IMAGE_META: Record<string, ImageMeta> = ${JSON.stringify(manifest, null, 2)}\n`,
)

console.log(`[images] ${files.length} fotos, ${written} variantes generadas (${basename(outFile)}).`)
