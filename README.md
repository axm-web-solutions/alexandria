# Alexandria Drive

Plataforma de alquiler de vehículos premium — port a **React** del sistema de diseño "Alexandria Drive" (originalmente pantallas HTML generadas con Stitch).

Stack: **Vite + React 18 + React Router + Tailwind CSS**.

## Puesta en marcha

```bash
npm install
npm run dev      # servidor de desarrollo (Vite)
npm run build    # build de producción
npm run preview  # sirve el build
```

## Flujo de la app

- **`/`** — La **Tienda** (galería de flota). Portada **pública**: se puede explorar, filtrar y buscar sin sesión.
- **Reservar** y las secciones **Mi Actividad**, **Mis Reservas**, **Mi Perfil** exigen iniciar sesión.
- **`/admin/*`** — panel de administración (requiere rol admin).
- **`/indice`** — índice con las 14 pantallas convertidas (aid de navegación/demo).

### Credenciales de demostración

| Rol | Correo | Contraseña | Aterriza en |
|-----|--------|-----------|-------------|
| Admin | `admin@alexandria.com` | `admin123` | Centro de Control |
| Curador | `julian@alexandria.com` | `curator123` | Tienda |

La sesión es simulada (mock) y se guarda en `localStorage`.

## Estructura

```
src/
  auth/          # contexto de sesión + usuarios mock + guards
  components/    # navegación compartida (TopNav, AdminSideNav, MobileTabBar)
  pages/         # las 14 pantallas + índice
  screens.js     # registro central de pantallas y rutas
  App.jsx        # enrutado + rutas protegidas por rol
tailwind.config.js  # sistema de diseño (colores, tipografías)
stitch_nexdrive_car_rental_hub/  # diseños HTML originales (referencia)
```
