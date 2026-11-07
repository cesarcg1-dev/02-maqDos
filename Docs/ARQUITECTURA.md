# Docs/ARQUITECTURA.md

Cómo está hecho el proyecto y por qué.

## Principios del proyecto

**Modular · Lazy Load · Progresivo** (regla del dueño, 2026-11-05):

1. **Modular** — Cada pantalla vive en `src/routes/<modulo>.tsx` (definición de
   ruta y metadatos `head`) y `src/routes/<modulo>.lazy.tsx` (componente). Lo
   compartido va en `src/components/`, utilidades en `src/lib/`, hooks en
   `src/hooks/`. Ningún módulo importa internals de otro; se comparte solo lo
   que está en esas carpetas comunes.
2. **Lazy Load** — Cada ruta carga su código **bajo demanda**: el router emite
   `import()` dinámico hacia el `.lazy.tsx`. Regla: ruta nueva = crear **ambos**
   archivos. No importar librerías pesadas (gráficas, PDF, Excel) de forma
   estática; si se usan, cargarlas con `import()` al momento de necesitarlas.
3. **Progresivo** — La app debe sentirse **ligera en celular**: un operador no
   debe descargar toda la app para subir su formulario. Reglas prácticas: SSR
   con la primera vista lista sin esperar a JS (ya lo hace TanStack Start),
   Tailwind 4 (CSS mínimo), iconos SVG (lucide), imágenes optimizadas si se
   agregan, cero dependencias pesadas sin justificar, y cada módulo funciona de
   forma independiente.

## Visión general

SPA con renderizado del lado del servidor (SSR) de TanStack Start. El ruteo es
**por archivo**: cada archivo en `src/routes/` define una ruta y su `<head>`.

## Stack

| Capa            | Tecnología                                        |
| --------------- | ------------------------------------------------- |
| UI              | React 19 + Tailwind CSS 4                          |
| Framework SSR   | TanStack Start 1.x (sobre Vite 8)                  |
| Ruteo           | TanStack Router (file-based)                       |
| Datos (cliente) | TanStack Query 5 (instalado; sin uso real aún)     |
| Componentes     | shadcn/ui (estilo new-york, base slate, lucide)    |
| Lenguaje        | TypeScript estricto                                 |
| Pruebas         | Vitest + Testing Library (jsdom)                   |
| Origen          | Generado con Lovable; mantenido a mano desde aquí  |

## Estructura de carpetas

```
src/
  routes/         Rutas de la app (ver tabla abajo)
  components/
    wf.tsx        Componentes del wireframe: Shell, Box, Btn, Tag, Table,
                  Field, Upload, FormPanel, useToggle
    ui/           shadcn/ui
  lib/            utils, captura y reporte de errores
  hooks/          use-mobile
  test/           setup y prueba de ruteo
  styles.css      Tailwind + variables del tema wireframe
  server.ts       Entrada del servidor (wrapper SSR con captura de errores)
  start.ts        Arranque de TanStack Start
  routeTree.gen.ts  AUTOGENERADO — no editar
```

## Rutas

Inventario con ID por pantalla (`P-01`…`P-14`): ver
[`Docs/PANTALLAS.md`](./PANTALLAS.md).

Cada ruta se compone de dos archivos (ver "Principios del proyecto"):
`<modulo>.tsx` con la ruta y el `head`, y `<modulo>.lazy.tsx` con el componente.

| Archivo (ruta + .lazy) | URL          | Módulo                |
| --------------------- | ------------ | --------------------- |
| `routes/index.tsx`    | `/`          | Dashboard (Centro de Control) |
| `routes/clientes.tsx` | `/clientes`  | Clientes (CRM)        |
| `routes/cotizaciones.tsx` | `/cotizaciones` | Cotizaciones       |
| `routes/ordenes.tsx`  | `/ordenes`   | Órdenes de Trabajo    |
| `routes/produccion.tsx` | `/produccion` | Producción (dashboard) |
| `routes/personal.tsx` | `/personal`   | Personal (RH)         |
| `routes/entrar.tsx`   | `/entrar`     | Entrada (login simulado) |
| `routes/dashboard.operador.tsx` | `/dashboard/operador` | Dashboard del operador |
| `routes/dashboard.gerente.tsx` | `/dashboard/gerente` | Dashboard del gerente de producción |
| `routes/dashboard.almacen.tsx` | `/dashboard/almacen` | Dashboard del almacén |
| `routes/inventario.tsx` | `/inventario` | Inventario           |
| `routes/maquinaria.tsx` | `/maquinaria` | Maquinaria y Activos |
| `routes/avance.tsx`   | `/avance`    | Avance de la OT (proceso × día) |
| `routes/captura.tsx`  | `/captura`   | Captura diaria del operador |
| `routes/__root.tsx`   | (layout)     | Shell raíz, 404 y página de error |

## Sesión simulada y roles

- `src/lib/session.ts`: catálogo de usuarios de demostración (`rol`, nombre,
  puesto, dashboard de entrada) y lectura/escritura del rol en `localStorage`.
- `src/hooks/use-sesion.ts`: expone la sesión a React y escucha cambios
  (`taller:sesion` y `storage`).
- `Shell` (`src/components/wf.tsx`) redirige a `/entrar` si no hay sesión y
  filtra el menú lateral según `navPorRol`.
- Es una capa **de demostración**: al conectar el backend (fase 4) se sustituye
  por autenticación real y permisos en el servidor, conservando rutas y
  dashboards.

## Avance y captura de piezas (datos de la demo)

- `src/lib/avance.ts`: ruta de fabricación por OT (`ORDENES_AVANCE`), calendario
  de dos semanas hábiles (`DIAS`), capturas diarias (`Captura`) y cálculos
  (`resumirOrden`: piezas por proceso y por día, avance total).
- Las capturas se guardan en `localStorage` (`taller.avance`); la primera vez se
  siembran datos de ejemplo que cuadran con la pantalla de referencia
  (310 / 500 piezas terminadas en la OT-1042).
- `src/hooks/use-avance.ts`: expone las capturas a React y escucha
  `taller:avance` y `storage`, así que `/captura`, `/avance`, `/ordenes` y el
  dashboard del operador se actualizan sin recargar.
- **Avance total** = piezas del proceso más atrasado ÷ piezas de la orden. Una
  pieza cuenta como terminada solo si pasó por toda la ruta.
- Al conectar el backend, `leerCapturas`/`guardarCaptura` se cambian por
  llamadas al servidor; las pantallas no cambian.

## Identificación de pantallas (pie de página)

Cada pantalla del sistema lleva un **pie de página** (como en Word) con su
número de ID y su ruta, para que al revisar la app se sepa exactamente qué
pantalla se está viendo. Ejemplo:

> **P-07 · Clientes y Contactos · /clientes**

- El pie se renderiza automáticamente en `Shell` (`src/components/wf.tsx`) a
  partir de la ruta actual (`useLocation`) y de la tabla `PANTALLAS` definida
  en ese mismo archivo.
- `/entrar` (P-01) lo incluye a mano porque no usa `Shell`.
- **Sub-pantallas (formularios y modales)** dentro de una pantalla se numeran
  como `P-XX.y` (ej. `P-07.1` = Alta de cliente). Se muestran en el pie del
  `FormPanel` pasando la prop `id="P-07.1 · Alta de cliente"`.
- **Toda pantalla nueva debe:**
  1. Registrarse en `Docs/PANTALLAS.md` con un ID (`P-XX`), título, URL y
     archivos (y `P-XX.y` para sus formularios).
  2. Agregarse a la tabla `PANTALLAS` de `src/components/wf.tsx` para que el
     pie aparezca automáticamente.
- No se borra ni se oculta el pie: es parte del wireframe hasta el diseño final.

## Convenciones

- Alias `@/` → `src/`.
- Los wireframes usan componentes de `wf.tsx` con datos ficticios embebidos;
  al conectar backend se reemplazan por TanStack Query + formularios
  (react-hook-form + zod ya están instalados).
- `vite.config.ts` ya incluye TanStack Start, React, Tailwind y tsconfig paths:
  **no añadir plugins duplicados**.
- `routeTree.gen.ts` se regenera al crear/renombrar archivos en `routes/`.
- El servidor de desarrollo escucha en el **puerto 8080** (lo fija
  `@lovable.dev/vite-tanstack-config`).
- Estilos de wireframe (`.wf-box`, `.wf-btn`, `.wf-input`...) definidos en
  `styles.css`; se sustituirán por el diseño final.

## Flujo de datos (hoy)

No hay flujo de datos real: los componentes renderizan arreglos constantes.
No persiste nada. Toda interacción (alta, filtro, búsqueda) es local al
estado de React o inexistente.
