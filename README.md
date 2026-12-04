# Distrito 25

Sitio en español para Distrito 25, taquería y cocina mexicana en la Calle 25
entre M y N, Vedado, La Habana. Una sola página con portada, historia, los
platos imperdibles, la carta filtrable por categoría, el local, reseñas de
clientes y la información para visitar el restaurante.

## Ejecutar

```sh
bun install
bun run dev        # http://127.0.0.1:5308
bun run typecheck
bun run build      # dist/client (activos) + dist/distrito_25/index.js (Worker)
```

En desarrollo Vite sirve la página sin el runtime de Workers; el plugin de
Cloudflare solo se usa al compilar, para generar el Worker que sirve la SPA.

## Editar

- **`src/data.ts`** reúne todos los textos, precios y fotos: `SITE` (dirección,
  horario, correo, enlaces), `MENU` y `CATEGORIES`, `REVIEWS`, `STORY`, `LOCAL`,
  `VISIT`, `NAV` y `FOOTER`.
- Las fotos se referencian desde `PHOTOS` en `src/data.ts`. Las de los platos
  están en `public/images/photos/` y las de ambiente en
  `public/images/distrito/`.
- La página y sus secciones están en `src/pages/Home.tsx`; la cabecera y el pie
  en `src/components/Layout.tsx`; los estilos y la paleta en `src/styles.css`.
- `src/worker/index.ts` solo expone `GET /api/health` y sirve los activos. No hay
  carrito ni pagos: los precios y la carta son de referencia.

## La carta y el panel

La carta publicada ya no se edita en el código: la sirve `/api/menu` y se
administra desde `/admin` (nombre, precio, unidad, sección y foto).

- **Dónde se guarda:** en Vercel Blob (`data/menu.json` y las fotos en
  `productos/`). En desarrollo, en `.local-data/`, que está ignorado por git.
- **Dónde vive la contraseña:** en la variable de entorno `ADMIN_PASSWORD` del
  proyecto en Vercel, cifrada y legible solo por las Functions en ejecución. No
  está en el repositorio ni en ninguna base de datos: para cambiarla se edita la
  variable y se vuelve a desplegar.
- **La sesión:** una cookie `d25_admin`, `HttpOnly` y firmada con `AUTH_SECRET`
  (7 días). El servidor no guarda sesiones: solo verifica la firma.
- **Semilla:** `src/menu.json` es la copia empaquetada en el build. Si la API no
  responde (por ejemplo en el Worker de Cloudflare, que no tiene panel), el sitio
  la usa y sigue funcionando.

Variables necesarias (`bun run dev` las lee de `.env`):

```sh
ADMIN_PASSWORD=...     # contraseña del panel
AUTH_SECRET=...        # openssl rand -base64 32
BLOB_STORE_ID=...      # lo inyecta Vercel al conectar Storage → Blob
BLOB_READ_WRITE_TOKEN= # idem (o se usa OIDC con VERCEL_OIDC_TOKEN)
```

En Vercel solo hay que escribir a mano las dos primeras; las del Blob aparecen
solas al conectar el almacén al proyecto. Toda variable nueva necesita un
nuevo despliegue para que las Functions la lean.

`bun run dev` monta `/api/*` con la misma lógica que las Functions de Vercel, así
que el panel se puede probar completo en local sin token ni cuenta.

## Modo abierto o cerrado

Una sola variable, `VITE_SITE_MODE`, decide qué se publica:

```sh
VITE_SITE_MODE=open     # la web normal
VITE_SITE_MODE=closed   # pantalla de «sitio cerrado»
```

- **Sin la variable, cualquier build queda cerrado.** Es a propósito: si se
  olvida en Vercel, no se publica la web terminada. En `bun run dev` el defecto
  es abierto, salvo que definas `VITE_SITE_MODE=closed` en la terminal.
- **Se resuelve en el build.** Vite sustituye el valor en el bundle, así que
  cambiar de modo en Vercel es editar la variable y **redesplegar** (Deployments
  → Redeploy). No hay interruptor en caliente. Ojo: el bundle se genera igual en
  los dos modos (el código de las páginas sigue dentro del JS, aunque nunca se
  monte ni se enlace), así que el cierre es de uso, no un borrado del sitio.
- **Cierra también la API.** `api/_lib/site-mode.ts` lee la misma variable en
  tiempo de ejecución: con el sitio cerrado, `/api/*` responde `503`
  `{"error":"El sitio está cerrado por ahora"}`. El panel `/admin` queda
  inaccesible mientras esté cerrado.
- La pantalla de cerrado (`src/pages/Closed.tsx`) usa la paleta y el logotipo
  del local, con la dirección, el horario y dos enlaces (Google Maps y correo),
  y se marca `noindex` para no aparecer en buscadores.

### Cómo se compila la API

Vercel recoge las funciones de `api/` **antes** del build y las ejecuta sin
empaquetar como ESM de Node; un import relativo sin extensión (`./_lib/core`)
revienta allí con `ERR_MODULE_NOT_FOUND` (500 en todos los endpoints) aunque en
local funcione. Por eso el código fuente vive en `api/_src/` y `api/_lib/` (las
carpetas con guion bajo no se publican como funciones) y los archivos de `api/`
son bundles autocontenidos:

```sh
bun run build:api    # api/_src/*.ts → api/{menu,session,upload}.js
```

Esos tres `.js` **se commitean** (Vercel solo despliega lo que ya está en el
repo) y hay que regenerarlos con `bun run build:api` cada vez que se toque
cualquier archivo de `api/`. `bun run build:vercel` ya lo hace por ti.
