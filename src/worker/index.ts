import { Hono } from 'hono'

// Worker delante del sitio estático: sirve la API mínima y deja el resto a los
// activos (el index.html de la SPA).
type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

app.get('/api/health', (c) => c.json({ ok: true }))

app.all('/api/*', (c) => c.json({ error: 'No encontrado' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
