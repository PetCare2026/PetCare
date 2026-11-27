# PetCare · Front (React + Vite)

Interfaz móvil de PetCare, implementada a partir del diseño de Figma:
<https://www.figma.com/design/0aGQhZ61oisBBVKLGh0Iky/PetCare>

## Requisitos

- Node.js 20 o superior

## Puesta en marcha

```bash
npm install
npm run dev        # servidor de desarrollo
npm run build      # typecheck + build de producción
npm run preview    # sirve el build
```

## Pantallas y rutas

| Pantalla Figma     | Ruta                      | Archivo                         |
| ------------------ | ------------------------- | ------------------------------- |
| Inicio de sesión   | `/login`                  | `src/pages/Login.tsx`           |
| Registro usuario   | `/registro`               | `src/pages/Register.tsx`        |
| Dashboard          | `/dashboard`              | `src/pages/Dashboard.tsx`       |
| Resultados         | `/resultados`             | `src/pages/Results.tsx`         |
| Perfil y reserva   | `/servicios/:providerId`  | `src/pages/ServiceProfile.tsx`  |

`/dashboard`, `/resultados` y `/servicios/:providerId` requieren sesión (`src/auth/RequireAuth.tsx`).

## Estructura

```
src/
├── assets/        # imágenes e iconos exportados de Figma
├── auth/          # contexto de sesión y rutas protegidas
├── components/    # Button, Field, SelectField, DateField, DatePicker, Checkbox,
│                  # ServiceBadge, NavBar, NearbyServiceCard, ServiceResultCard, Alert
├── data/          # categorías y datos de ejemplo
├── lib/           # formato de moneda/fechas y normalización de texto
├── pages/         # una pantalla por ruta
├── services/      # capa de acceso a datos (auth y reservas)
└── styles/        # tokens de diseño y estilos base
```

Los tokens de Figma (colores, espaciado, radios y tipografías) están en
`src/styles/global.css` como variables CSS (`--action-primary`, `--space-16`, …).
No se usa Tailwind: cada componente tiene su propio `.css`.

## Pendiente de conectar al backend

`src/services/auth.ts` y `src/services/bookings.ts` están **simulados**
(localStorage; el login acepta cualquier usuario/contraseña no vacíos).
Son los únicos archivos que hay que cambiar para usar una API real.
Los datos de `src/data/providers.ts` también son de ejemplo.

## Notas del diseño

- La categoría de alojamiento se llama **Cuidado** en badges y dashboard, y
  **Hospedaje** en el menú de "Tipo de servicio" (así está en Figma).
- El color de error de formularios (`--status-error-text`) no existe aún en Figma.
- El teclado del archivo de Figma es del sistema operativo y no se implementa.
