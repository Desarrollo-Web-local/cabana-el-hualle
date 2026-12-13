# Cabaña El Hualle

Landing + panel `/admin` · Next.js 16 (App Router) · Tailwind CSS 4 · Supabase

## Puesta en marcha

1. `cp .env.example .env.local` y completa URL y clave pública de Supabase.
2. En Supabase → **SQL Editor**, ejecuta completo `supabase/schema.sql`
   (crea tablas, RLS, permisos y el bucket público `cabana-media`).
   Si ya existían `site_content`, `pricing_promos` o `reviews` con otra estructura,
   se renombran a `*_legacy_<fecha>` sin borrar datos.
3. En **Authentication → Users** crea tu usuario (correo + contraseña) y hazlo admin:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'tu-correo@ejemplo.cl';
   ```
4. Recomendado: desactiva los registros públicos (Authentication → Providers → Email → *Allow new users to sign up*).
5. `npm install` · `npm run dev` → http://localhost:3000 y http://localhost:3000/admin

## Panel /admin

- **Textos**: todas las secciones. En la bienvenida, `*palabra*` pinta la pincelada verde.
- **Contacto**: WhatsApp (solo números, ej. `56912345678`), mensaje prellenado, Instagram, Airbnb/Booking opcionales, mapa.
- **Tarifas**: tarifa base y promociones (crear, editar, activar/desactivar, eliminar).
- **Fotos**: se convierten a WebP en el navegador (máx. 1920 px, < 350 KB) con `utils/imageCompression.ts`
  y se suben a `cabana-media`. Pie de foto, orden y eliminación. Por sección se usa la primera foto
  (portada, ríos, entorno, anfitrión); “Espacios” es la galería completa.
- **Reseñas**: las enviadas desde el sitio llegan pendientes; apruébalas, ocúltalas o elimínalas.

Los cambios se publican al instante (revalidación de `/`); además la página se regenera cada 5 minutos.
Mientras no haya fotos propias subidas desde /admin, se usan las de `public/fotos` (ver `lib/localMedia.ts`).

## Fotos incluidas y logo

- Los originales van en `fotos-origen/` (ignorada por git). `npm run fotos` los convierte a WebP
  livianos en `public/fotos/` (bajo ~300 KB) y genera `public/logo.png`, `app/favicon.ico`,
  `app/icon.png` y `app/apple-icon.png` a partir de `fotos-origen/Logo.jpg`.
- Qué foto va en cada sección, sus pies y su encuadre se define en `lib/localMedia.ts`.
- Esas fotos se muestran mientras una sección no tenga fotos propias en Supabase; al subir desde
  `/admin`, las subidas reemplazan a las incluidas en esa sección.
