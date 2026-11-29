# Docs/PANTALLAS.md

Inventario de pantallas del sistema, con un ID fijo por pantalla.
Última actualización: 2026-11-28.

## Cómo leer los IDs

- **`P-xx`** — pantalla con ruta propia.
- **`P-xx.y`** — sub-pantalla o formulario emergente dentro de `P-xx`
  (modal, alta, detalle, confirmación). Se numera en el orden en que se creó.
- **`L-xx`** — pieza de layout o sistema (no es una pantalla).
- Cada pantalla se compone de **dos archivos**: `<ruta>.tsx` (ruta y metadatos
  `head`) y `<ruta>.lazy.tsx` (componente, carga bajo demanda).
- **Pie de página:** toda pantalla muestra al final su ID y su ruta
  (`P-07 · Clientes y Contactos · /clientes`), renderizado por `Shell`
  (`src/components/wf.tsx`). Al agregar una pantalla nueva, registra el ID aquí
  y en la tabla `PANTALLAS` de `wf.tsx`.

## Árbol actual

```text
Sistema de Gestión del Taller
│
├── ACCESO
│   ├── P-15 · Landing page pública
│   │          URL: /landing
│   │          Archivos: landing.tsx + landing.lazy.tsx
│   │          Acceso: sin sesión
│   └── P-01 · Entrada / login simulado
│              URL: /entrar
│              Archivos: entrar.tsx + entrar.lazy.tsx
│              Acceso: sin sesión (5 usuarios de demostración)
│
├── DASHBOARDS POR ROL
│   ├── P-02 · Centro de Control (Dueño)
│   │          URL: /
│   │          Archivos: index.tsx + index.lazy.tsx
│   │
│   ├── P-03 · Dashboard del Operador
│   │          URL: /dashboard/operador
│   │          Archivos: dashboard.operador.tsx + dashboard.operador.lazy.tsx
│   │
│   ├── P-04 · Dashboard del Gerente de Producción
│   │          URL: /dashboard/gerente
│   │          Archivos: dashboard.gerente.tsx + dashboard.gerente.lazy.tsx
│   │
│   ├── P-05 · Dashboard del Almacén
│   │          URL: /dashboard/almacen
│   │          Archivos: dashboard.almacen.tsx + dashboard.almacen.lazy.tsx
│   │
│   └── P-06 · Personal (RH)
│              URL: /personal
│              Archivos: personal.tsx + personal.lazy.tsx
│
├── OPERACIÓN / MÓDULOS
│   ├── P-07 · Clientes (CRM)              /clientes
│   ├── P-08 · Cotizaciones                /cotizaciones
│   ├── P-09 · Órdenes de Trabajo          /ordenes
│   ├── P-10 · Producción                  /produccion
│   ├── P-11 · Inventario                  /inventario
│   ├── P-12 · Maquinaria y Activos        /maquinaria
│   ├── P-13 · Avance de la OT             /avance
│   └── P-14 · Capturar piezas (operador)  /captura
│
└── SISTEMA (no son pantallas)
    ├── L-01 · Layout raíz, 404 y error    src/routes/__root.tsx
    ├── L-02 · Shell del wireframe         src/components/wf.tsx
    └── ⚙ routeTree.gen.ts (autogenerado, no editar)
```

## Listado de pantallas

| ID   | Pantalla                        | URL                    | Archivos                              | Estado                 |
| ---- | ------------------------------- | ---------------------- | ------------------------------------- | ---------------------- |
| P-01 | Entrada / login simulado        | `/entrar`              | `entrar.tsx` + `entrar.lazy.tsx`      | Demo sin contraseña    |
| P-02 | Centro de Control (Dueño)       | `/`                    | `index.tsx` + `index.lazy.tsx`        | Wireframe, datos ficticios |
| P-03 | Dashboard del Operador          | `/dashboard/operador`  | `dashboard.operador.tsx` + `.lazy.tsx` | Wireframe, datos ficticios |
| P-04 | Dashboard del Gerente           | `/dashboard/gerente`   | `dashboard.gerente.tsx` + `.lazy.tsx`  | Wireframe, datos ficticios |
| P-05 | Dashboard del Almacén           | `/dashboard/almacen`   | `dashboard.almacen.tsx` + `.lazy.tsx`  | Wireframe, datos ficticios |
| P-06 | Personal (RH)                   | `/personal`            | `personal.tsx` + `personal.lazy.tsx`  | Wireframe, datos ficticios |
| P-07 | Clientes (CRM)                  | `/clientes`            | `clientes.tsx` + `clientes.lazy.tsx`  | Wireframe, datos ficticios |
| P-08 | Cotizaciones                    | `/cotizaciones`        | `cotizaciones.tsx` + `.lazy.tsx`      | Conectada a la base (listado + alta) |
| P-09 | Órdenes de Trabajo              | `/ordenes`             | `ordenes.tsx` + `ordenes.lazy.tsx`    | Conectada a la base (listado + Kanban + alta) |
| P-10 | Producción                      | `/produccion`          | `produccion.tsx` + `produccion.lazy.tsx` | Wireframe, datos ficticios |
| P-11 | Inventario                      | `/inventario`          | `inventario.tsx` + `inventario.lazy.tsx` | Wireframe, datos ficticios |
| P-12 | Maquinaria y Activos            | `/maquinaria`          | `maquinaria.tsx` + `maquinaria.lazy.tsx` | Wireframe, datos ficticios |
| P-13 | Avance de la OT                 | `/avance`              | `avance.tsx` + `avance.lazy.tsx`      | Conectada a la base (DB) |
| P-14 | Capturar piezas (operador)      | `/captura`             | `captura.tsx` + `captura.lazy.tsx`    | Conectada a la base (DB) |
| P-15 | Landing page pública            | `/landing`             | `landing.tsx` + `landing.lazy.tsx`    | Pública, sin sesión      |

## Sub-pantallas (formularios y modales)

| ID     | Pantalla padre | Descripción                          | Dónde aparece                          |
| ------ | -------------- | ------------------------------------ | -------------------------------------- |
| P-07.1 | P-07 Clientes  | Alta de cliente y contacto principal | Modal al pulsar "+ Nuevo cliente" en `/clientes` |
| P-08.1 | P-08 Cotizaciones | Nueva cotización (formulario) | Modal al pulsar "+ Nueva cotización" en `/cotizaciones` |
| P-09.1 | P-09 Órdenes de Trabajo | Nueva OT (formulario) | Modal al pulsar "+ Nueva OT" en `/ordenes` |

## Acceso por rol (menú lateral)

| ID   | Pantalla              | Dueño | Operador | Gerente | Almacén | Personal (RH) |
| ---- | --------------------- | :---: | :------: | :-----: | :-----: | :-----------: |
| P-01 | Entrada               | —     | —        | —       | —       | —             |
| P-02 | Centro de Control     | ✓     |          |         |         |               |
| P-03 | Dashboard Operador    |       | ✓        |         |         |               |
| P-04 | Dashboard Gerente     |       |          | ✓       |         |               |
| P-05 | Dashboard Almacén     |       |          |         | ✓       |               |
| P-06 | Personal (RH)         | ✓     |          | ✓       |         | ✓             |
| P-07 | Clientes              | ✓     |          |         |         |               |
| P-08 | Cotizaciones          | ✓     |          |         |         |               |
| P-09 | Órdenes de Trabajo    | ✓     | ✓        | ✓       | ✓       | ✓             |
| P-10 | Producción            | ✓     |          | ✓       |         | ✓             |
| P-11 | Inventario            | ✓     | ✓        | ✓       | ✓       |               |
| P-12 | Maquinaria            | ✓     | ✓        | ✓       |         | ✓             |
| P-13 | Avance de la OT       | ✓     | ✓        | ✓       |         |               |
| P-14 | Capturar piezas       |       | ✓        |         |         |               |
| P-15 | Landing page          | —     | —        | —       | —       | —             |

P-01 y P-15 son las únicas pantallas accesibles **sin sesión**; el resto redirige a `/entrar`.

## Notas

- El menú se filtra por rol en `Shell` (`src/components/wf.tsx`) con el mapa
  `navPorRol`.
- La sesión es **simulada**: se guarda en `localStorage` desde
  `src/lib/session.ts` y se expone con `src/hooks/use-sesion.ts`. Todavía no hay
  contraseña ni backend.
- El bloqueo por **URL directa** no existe aún: el filtro es solo del menú. Los
  permisos reales en el servidor están en `ROADMAP.md` (sección "Acceso por rol").
- **P-09, P-13 y P-14 comparten datos reales de la demo**: el listado de OT y su
  avance se calculan con las capturas del operador, guardadas en `localStorage`
  (`taller.avance`) desde `src/lib/avance.ts` y expuestas con
  `src/hooks/use-avance.ts`. Al capturar piezas, el avance de la OT se recalcula
  solo. Se reinician con el botón "Reiniciar demo" de `/captura`.
- `src/routeTree.gen.ts` se autogenera al correr el servidor de desarrollo; no
  se edita a mano.

## Mantenimiento

Al crear una pantalla nueva:

1. Asignar el siguiente ID `P-xx` (no reutilizar IDs).
2. Crear el par `<modulo>.tsx` + `<modulo>.lazy.tsx`.
3. Registrarla en este documento y en `Docs/ARQUITECTURA.md` (tabla de rutas),
   `Docs/ALCANCE.md` y `CHANGELOG.md`.
