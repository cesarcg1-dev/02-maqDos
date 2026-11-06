# Docs/ARQUITECTURA.md

Cómo está hecho el proyecto y por qué.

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

| Archivo               | URL          | Módulo                |
| --------------------- | ------------ | --------------------- |
| `routes/index.tsx`    | `/`          | Dashboard (Centro de Control) |
| `routes/clientes.tsx` | `/clientes`  | Clientes (CRM)        |
| `routes/cotizaciones.tsx` | `/cotizaciones` | Cotizaciones       |
| `routes/ordenes.tsx`  | `/ordenes`   | Órdenes de Trabajo    |
| `routes/inventario.tsx` | `/inventario` | Inventario           |
| `routes/maquinaria.tsx` | `/maquinaria` | Maquinaria y Activos |
| `routes/__root.tsx`   | (layout)     | Shell raíz, 404 y página de error |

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
