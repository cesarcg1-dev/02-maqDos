# Docs/PANTALLAS.md

Inventario de pantallas del sistema, con un ID fijo por pantalla.
Última actualización: 2026-11-06.

## Cómo leer los IDs

- **`P-xx`** — pantalla con ruta propia.
- **`L-xx`** — pieza de layout o sistema (no es una pantalla).
- Cada pantalla se compone de **dos archivos**: `<ruta>.tsx` (ruta y metadatos
  `head`) y `<ruta>.lazy.tsx` (componente, carga bajo demanda).

## Árbol actual

```text
Sistema de Gestión del Taller
│
├── ACCESO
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
│   └── P-12 · Maquinaria y Activos        /maquinaria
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
| P-08 | Cotizaciones                    | `/cotizaciones`        | `cotizaciones.tsx` + `.lazy.tsx`      | Wireframe, datos ficticios |
| P-09 | Órdenes de Trabajo              | `/ordenes`             | `ordenes.tsx` + `ordenes.lazy.tsx`    | Wireframe, datos ficticios |
| P-10 | Producción                      | `/produccion`          | `produccion.tsx` + `produccion.lazy.tsx` | Wireframe, datos ficticios |
| P-11 | Inventario                      | `/inventario`          | `inventario.tsx` + `inventario.lazy.tsx` | Wireframe, datos ficticios |
| P-12 | Maquinaria y Activos            | `/maquinaria`          | `maquinaria.tsx` + `maquinaria.lazy.tsx` | Wireframe, datos ficticios |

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

P-01 es la única pantalla accesible **sin sesión**; el resto redirige a `/entrar`.

## Notas

- El menú se filtra por rol en `Shell` (`src/components/wf.tsx`) con el mapa
  `navPorRol`.
- La sesión es **simulada**: se guarda en `localStorage` desde
  `src/lib/session.ts` y se expone con `src/hooks/use-sesion.ts`. Todavía no hay
  contraseña ni backend.
- El bloqueo por **URL directa** no existe aún: el filtro es solo del menú. Los
  permisos reales en el servidor están en `MEJORAS.md` (sección "Acceso por rol").
- `src/routeTree.gen.ts` se autogenera al correr el servidor de desarrollo; no
  se edita a mano.

## Mantenimiento

Al crear una pantalla nueva:

1. Asignar el siguiente ID `P-xx` (no reutilizar IDs).
2. Crear el par `<modulo>.tsx` + `<modulo>.lazy.tsx`.
3. Registrarla en este documento y en `Docs/ARQUITECTURA.md` (tabla de rutas),
   `Docs/ALCANCE.md` y `CHANGELOG.md`.
