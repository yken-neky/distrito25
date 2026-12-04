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
BLOB_READ_WRITE_TOKEN= # lo inyecta Vercel al conectar Storage → Blob
```

`bun run dev` monta `/api/*` con la misma lógica que las Functions de Vercel, así
que el panel se puede probar completo en local sin token ni cuenta.
