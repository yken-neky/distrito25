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
