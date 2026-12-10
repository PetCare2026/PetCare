# PetCare

Manual de usuario del front de **PetCare**, una aplicación web para buscar y
reservar servicios para mascotas: veterinaria, peluquería, paseo y cuidado
(hospedaje).

La interfaz se adapta al tamaño de la pantalla: teléfono, tablet y computador.
En cada una cambia la disposición (columnas, tarjetas y formularios) para
aprovechar el ancho disponible.

> **Alcance de esta versión.** No hay servidor ni base de datos. El inicio de
> sesión, el registro y las reservas se simulan en el navegador y se guardan en
> `localStorage`. Los profesionales y las ofertas son datos de ejemplo.

## Qué contiene el repositorio

Este repositorio es solo la interfaz. Incluye:

- Las pantallas de la aplicación: inicio de sesión, registro, inicio
  (dashboard), resultados de búsqueda y reserva de un servicio.
- Componentes de interfaz reutilizables (botones, campos, calendario, tarjetas,
  barra de navegación).
- Datos de ejemplo de categorías, profesionales y ofertas.
- La lógica simulada de sesión y de reservas.
- Iconos, logotipos y la foto de servicio usados en las pantallas.
- La configuración para instalar dependencias, arrancar el servidor de
  desarrollo y generar la versión de producción.

No incluye API, base de datos ni panel de administración.

## Estructura

```
PetCare/
├── index.html              # página que carga la aplicación
├── package.json            # dependencias y scripts (dev, build, preview)
├── vite.config.ts          # configuración de Vite
├── tsconfig.json           # configuración de TypeScript
└── src/
    ├── main.tsx            # arranque: enrutador y sesión
    ├── App.tsx             # rutas de la aplicación
    ├── assets/
    │   ├── images/         # logo-petcare.png, logo-navbar.png, service-photo.png
    │   └── icons/          # iconos de categorías, formularios y favicon
    ├── auth/               # sesión activa y protección de rutas
    ├── components/         # piezas de interfaz (botón, campos, tarjetas, alerta…)
    ├── data/               # categorías y datos de ejemplo
    ├── lib/                # formato de precios, fechas y texto de búsqueda
    ├── pages/              # una pantalla por ruta
    ├── services/           # acceso a sesión y reservas (hoy simulado)
    └── styles/             # colores, tipografía y estilos base
```

Pantallas y rutas:

| Pantalla            | Ruta                     | Archivo                        |
| ------------------- | ------------------------ | ------------------------------ |
| Inicio de sesión    | `/login`                 | `src/pages/Login.tsx`          |
| Registro            | `/registro`              | `src/pages/Register.tsx`       |
| Inicio              | `/dashboard`             | `src/pages/Dashboard.tsx`      |
| Resultados          | `/resultados`            | `src/pages/Results.tsx`        |
| Reserva de servicio | `/servicios/:providerId` | `src/pages/ServiceProfile.tsx` |

Inicio, resultados y reserva exigen haber iniciado sesión. Cualquier otra
dirección redirige al inicio (o al login, si no hay sesión).

Tecnologías: React 18, TypeScript, Vite 6 y React Router 6. Los estilos son CSS
propio, sin framework. Las tipografías Inter y Plus Jakarta Sans se cargan
desde Google Fonts, así que hace falta conexión a internet la primera vez que
se abre la aplicación.

## Requisitos

- [Node.js](https://nodejs.org/) 20 o superior
- npm (viene con Node.js)
- Un navegador actual (Chrome, Edge, Firefox o Safari)

Para comprobar la versión instalada:

```bash
node -v
npm -v
```

## Puesta en marcha

La aplicación ya está publicada en Render:

<https://petcare-fo5w.onrender.com/>

Puedes usarla desde ese enlace, en el navegador del teléfono, de una tablet o
de un computador, sin instalar nada.

Para ejecutarla en tu equipo, en la carpeta del proyecto:

```bash
npm install
npm run dev
```

El servidor de desarrollo queda en <http://localhost:5173>. Déjalo en marcha
mientras uses la aplicación. Para detenerlo, pulsa `Ctrl + C` en esa terminal.

Si partes del repositorio remoto:

```bash
git clone https://github.com/PetCare2026/PetCare.git
cd PetCare
npm install
npm run dev
```

Otros comandos:

| Comando             | Qué hace                                              |
| ------------------- | ----------------------------------------------------- |
| `npm run dev`       | Arranca la aplicación en modo desarrollo              |
| `npm run build`     | Comprueba los tipos y genera la versión en `dist/`   |
| `npm run preview`   | Sirve en local lo generado en `dist/`                 |
| `npm run typecheck` | Solo comprueba los tipos, sin generar archivos        |
| `npm test`          | Corre todas las pruebas una vez                       |
| `npm run test:watch` | Corre las pruebas y las repite al guardar cambios    |
| `npm run test:coverage` | Corre las pruebas y mide la cobertura (mínimo 85 %) |

`npm run build` no abre la aplicación. Después de un build correcto, `npm run preview` la sirve como quedaría publicada.

## Pruebas

Las pruebas unitarias y de componentes usan [Vitest](https://vitest.dev/) con
[React Testing Library](https://testing-library.com/docs/react-testing-library/intro/).
Cada archivo de prueba va junto al archivo que prueba, con la terminación
`.test.ts` o `.test.tsx` (por ejemplo `src/lib/format.test.ts`).

```bash
npm test                # corre todas las pruebas
npm run test:coverage   # corre las pruebas y genera el reporte de cobertura
```

El reporte de cobertura aparece en la terminal y en `coverage/index.html`.
Si la cobertura baja del 85 % en líneas, funciones o ramas, el comando falla.

En `src/test/` están la configuración común (`setup.ts`) y utilidades para
renderizar con el router y la sesión (`utils.tsx`): `renderWithProviders`,
`renderAtRoute` y `loginAs`.

## Instrucciones de funcionamiento

### 1. Entrar o crear una cuenta

1. Abre <https://petcare-fo5w.onrender.com/> o, si la arrancaste en local,
   <http://localhost:5173>. Si no hay sesión, la aplicación lleva a
   **Iniciar sesión**.
2. Escribe cualquier usuario y cualquier contraseña que no estén vacíos, y
   pulsa **Iniciar sesión**. En esta versión no se comprueba contra un servidor.
3. Si aún no tienes cuenta, entra en **Crear una cuenta** (`/registro`) y completa:
   - nombre completo
   - usuario
   - correo con formato válido (debe incluir `@` y un dominio)
   - contraseña de al menos 12 caracteres
   - la misma contraseña repetida en **Confirmar contraseña**

Al entrar o registrarte, la aplicación abre el inicio. La sesión se recuerda en
ese navegador hasta que pulses **Cerrar sesión**.

### 2. Buscar un servicio

En el inicio puedes:

- Escribir un servicio o un profesional en **Buscar servicio** y enviar la
  búsqueda. El texto se compara con el nombre de la oferta, la categoría y el
  nombre del profesional.
- Pulsar una categoría: **Veterinaria**, **Peluquería**, **Paseo** o
  **Cuidado**.
- Pulsar **Buscar atención de urgencia**. Solo muestra ofertas de veterinaria.
- Abrir un profesional de **Cerca de ti**.

En **Resultados** ves cuántos servicios coinciden y puedes cambiar el filtro
con las pastillas **Todos**, **Veterinaria**, **Peluquería**, **Paseo**,
**Cuidado** y **Urgencia**. Si no hay coincidencias, usa **Ver todos los
servicios** o **← Volver atrás**.

Cada tarjeta muestra el servicio, la valoración y el precio por hora en pesos
colombianos. **Reservar** abre la ficha de ese profesional.

### 3. Reservar

1. En **Reserva de servicio**, revisa el nombre, la especialidad, la valoración
   y las categorías del profesional.
2. Elige el **Tipo de servicio**. La tarifa por hora aparece al seleccionarlo.
   En el menú, la categoría de cuidado se llama **Hospedaje**.
3. Elige la **Fecha de la reserva**. Las fechas anteriores a hoy no se pueden
   seleccionar.
4. Marca **Acepto las condiciones y términos de uso**.
5. Pulsa **Reservar**.

Si falta el servicio, la fecha o la aceptación de las condiciones, el
formulario indica qué corregir. Si la reserva se guarda, vuelves al inicio y
aparece el aviso **Reserva creada correctamente**. El aviso se cierra solo a
los pocos segundos, o al pulsar su botón de cierre.

La reserva queda guardada en el navegador. Esta versión no muestra un listado
de reservas ni envía confirmación por correo.

### 4. Salir

**Cerrar sesión**, en la barra superior, borra la sesión y vuelve al login. El
logo de esa barra regresa al inicio.

### Datos de ejemplo

Hay dos profesionales en **Cerca de ti**: Dra. Lucía Caminos y Dr. Andrés
Rojas. Las ofertas publicadas (consulta a domicilio, corte de pelo, paseo y
cuidado temporal) corresponden a la Dra. Lucía Caminos. El Dr. Andrés Rojas
ofrece veterinaria desde su ficha, aunque no aparece como tarjeta en
resultados.
