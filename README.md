# PetCare · Front (React + Vite)

Interfaz móvil de **PetCare**, una app para encontrar y reservar servicios para
mascotas: veterinaria, peluquería, paseo y cuidado. Está implementada a partir
del diseño de Figma (página **Mobile**):
<https://www.figma.com/design/0aGQhZ61oisBBVKLGh0Iky/PetCare>

> **Estado:** front completo y navegable, con login y reservas **simulados**.
> Todavía no hay backend (ver [Conectar el backend](#conectar-el-backend)).

## Requisitos

- Node.js 20 o superior
- npm

## Puesta en marcha

```bash
git clone https://github.com/PetCare2026/PetCare.git
cd PetCare
npm install
npm run dev        # servidor de desarrollo en http://localhost:5173
```

Otros scripts:

| Comando             | Qué hace                                    |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo con recarga en vivo  |
| `npm run build`     | Comprobación de tipos (`tsc`) + build en `dist/` |
| `npm run preview`   | Sirve el build de producción                |
| `npm run typecheck` | Solo la comprobación de tipos               |

> El diseño es móvil (393 × 852). En el navegador de escritorio, usa la vista
> de dispositivo de las DevTools para verlo como en Figma.

## Cómo probarlo

1. Entra en `/login` y usa **cualquier usuario y contraseña no vacíos**. Es un login simulado.
2. En el **Dashboard**:
   - busca un servicio, elige una categoría o pulsa *Buscar atención de urgencia*;
   - o abre un proveedor de *Cerca de ti*.
3. En **Resultados**, pulsa *Reservar* en una tarjeta.
4. En **Perfil y reserva**, elige el tipo de servicio y una fecha (las fechas
   pasadas están deshabilitadas), acepta los términos y pulsa *Reservar*.
   Aparece la alerta *Reserva confirmada*.
5. *Cerrar sesión* (arriba a la derecha) vuelve al login.

## Pantallas y rutas

| Pantalla Figma   | Ruta                     | Archivo                        |
| ---------------- | ------------------------ | ------------------------------ |
| Inicio de sesión | `/login`                 | `src/pages/Login.tsx`          |
| Registro usuario | `/registro`              | `src/pages/Register.tsx`       |
| Dashboard        | `/dashboard`             | `src/pages/Dashboard.tsx`      |
| Resultados       | `/resultados`            | `src/pages/Results.tsx`        |
| Perfil y reserva | `/servicios/:providerId` | `src/pages/ServiceProfile.tsx` |

- `/dashboard`, `/resultados` y `/servicios/:providerId` requieren sesión
  (`src/auth/RequireAuth.tsx`). Cualquier otra ruta redirige a `/dashboard`.
- `/resultados` acepta estos filtros: `?categoria=veterinaria|peluqueria|paseo|hospedaje`,
  `?q=texto` y `?urgencia=1`.
- `/servicios/:providerId` acepta `?servicio=<categoría>` para preseleccionar el tipo de servicio.

## Stack

- **React 18 + TypeScript**, empaquetado con **Vite 6**
- **react-router-dom 6** para la navegación
- **CSS plano**, sin Tailwind: un `.css` por componente y los tokens de diseño en
  `src/styles/global.css`
- Tipografías **Inter** y **Plus Jakarta Sans**, cargadas desde Google Fonts

## Estructura

```
src/
├── assets/
│   ├── images/    # logo-petcare.png, logo-navbar.png, service-photo.png
│   └── icons/     # 14 iconos SVG exportados de Figma
├── auth/          # contexto de sesión y rutas protegidas
├── components/    # Button, Field, SelectField, DateField, DatePicker, Checkbox,
│                  # ServiceBadge, NavBar, NearbyServiceCard, ServiceResultCard,
│                  # Rating, Alert
├── data/          # categorías y datos de ejemplo (proveedores y ofertas)
├── lib/           # formato de moneda/fechas y normalización de texto
├── pages/         # una pantalla por ruta
├── services/      # capa de acceso a datos (auth y reservas), hoy simulada
└── styles/        # tokens de diseño y estilos base
```

## Diseño y assets

- Los tokens de Figma (colores, espaciado, radios y tipografías) están en
  `src/styles/global.css` como variables CSS (`--action-primary`, `--space-16`, …).
- **Todos los assets de `src/assets` son los exportados directamente de
  Figma**, sin redibujar ni sustituir. Si cambias uno en Figma, vuelve a
  exportarlo con el mismo nombre de archivo.
- El logo del login y el del NavBar son el mismo PNG. El NavBar muestra solo un
  recorte, hecho con CSS (`src/components/NavBar.css`), igual que en Figma.
- `service-photo.png` es en realidad un JPEG, porque así está guardado en Figma.
  El navegador lo muestra sin problema.
- El teclado que aparece en el archivo de Figma es el del sistema operativo y no se implementa.

### Decisiones respecto a Figma

- La categoría de alojamiento se llama **Cuidado** en badges y dashboard, y
  **Hospedaje** en el menú *Tipo de servicio*. Así está en Figma.
- El título de la sección dice **"Cerca de ti"**. En Figma pone "Cerca de tí", con una tilde de más.
- El color de error de formularios (`--status-error-text`) no existe en Figma;
  se añadió para los mensajes de validación.
- El botón *Reservar* de las tarjetas de resultados mide 61 px, como en Figma.

### Diferencias menores conocidas

- **Registro:** la ayuda *"Contraseña: utiliza al menos 12 caracteres"* va bajo
  el campo *Contraseña*. En Figma aparece al final del formulario.
- **Calendario:** los días del mes siguiente se muestran en color normal. En Figma se ven atenuados.

## Conectar el backend

No hay API todavía. Todo lo que dependerá de ella está aislado:

| Archivo                   | Hoy                                                    | Pendiente                        |
| ------------------------- | ------------------------------------------------------ | -------------------------------- |
| `src/services/auth.ts`    | Login y registro simulados; sesión en `localStorage`   | Autenticación real               |
| `src/services/bookings.ts`| Reservas guardadas en `localStorage`                   | Crear y listar reservas en la API |
| `src/data/providers.ts`   | Proveedores y ofertas de ejemplo (p. ej. "Dr. Andrés Rojas" es inventado) | Datos reales de la API |

Las páginas solo usan estas funciones, así que al conectar la API no debería
hacer falta tocarlas.

## Pendiente

- Conectar el backend (ver arriba).
- `npm audit` reporta 2 avisos moderados en `react-router` 6. La corrección
  sugerida (`npm audit fix --force`) cambia de versión mayor: revisarla antes de aplicarla.

## Cómo contribuir

1. Crea una rama desde `main`: `git checkout -b feature/nombre-del-cambio`.
2. Comprueba que `npm run build` pasa.
3. Abre un pull request hacia `main` para que se revise antes de hacer merge.
