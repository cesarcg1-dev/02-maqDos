# Taller — Sistema de Gestión

Sistema de gestión para un **taller de maquinado**: clientes (CRM), cotizaciones,
órdenes de trabajo (OT), inventario de materiales y un tablero de control (dashboard).

> **Estado actual:** el proyecto contiene los **wireframes** (esqueleto visual con
> datos ficticios). Todavía no hay backend, base de datos ni autenticación.
> Ver [Docs/ESTADO.md](Docs/ESTADO.md) para el avance y [ROADMAP.md](ROADMAP.md)
> para la hoja de ruta hacia el sistema real.

## Requisitos

- **Node.js 24+** y **npm 11+**
- (Opcional) VS Code con la extensión de vista previa “Simple Browser” para abrir
  la app dentro del editor.

> **No usar Golive / Live Server:** este proyecto necesita Vite para compilar
> TypeScript y React. Live Server solo sirve archivos estáticos y la app no arranca.

## Instalación

```sh
npm install
```

## Comandos

| Comando            | Qué hace                                            |
| ------------------ | --------------------------------------------------- |
| `npm run dev`      | Servidor de desarrollo en **http://localhost:8080/** |
| `npm run build`    | Build de producción                                  |
| `npm run preview`  | Sirve el build de producción                          |
| `npm run test`     | Pruebas (Vitest)                                     |
| `npm run lint`     | ESLint                                               |
| `npm run format`   | Prettier                                             |

## Estructura

```
src/
  routes/          Páginas (ruteo por archivo de TanStack Router)
  components/
    wf.tsx         Componentes de wireframe (Shell, Table, FormPanel...)
    ui/            Componentes shadcn/ui (no editar salvo necesidad)
  lib/             Utilidades y reporte de errores
  hooks/           Hooks compartidos
  test/            Pruebas
Docs/              Documentación del proyecto (estado, bitácora, alcance...)
```

## Documentación

- [Docs/ESTADO.md](Docs/ESTADO.md) — dónde va el trabajo hoy
- [Docs/BITACORA.md](Docs/BITACORA.md) — registro de sesiones
- [Docs/ALCANCE.md](Docs/ALCANCE.md) — qué incluye y qué no
- [Docs/ARQUITECTURA.md](Docs/ARQUITECTURA.md) — cómo está hecho
- [Docs/MODELO-DATOS.md](Docs/MODELO-DATOS.md) — tablas, relaciones y reglas de la base de datos
- [Docs/PANTALLAS.md](Docs/PANTALLAS.md) — inventario de pantallas (P-01…P-15)
- [Docs/PLAN.md](Docs/PLAN.md) — fases para llevar la maqueta a producción
- [ROADMAP.md](ROADMAP.md) — pendientes y hoja de ruta
- [CONTRIBUTING.md](CONTRIBUTING.md) — cómo trabajar en el repo
- [AGENTS.md](AGENTS.md) — reglas para asistentes de IA

## Stack

React 19 · TypeScript (strict) · TanStack Start / Router / Query · Vite 8 ·
Tailwind CSS 4 · shadcn/ui · Vitest · generado originalmente con Lovable
