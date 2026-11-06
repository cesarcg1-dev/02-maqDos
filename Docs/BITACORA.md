# Docs/BITACORA.md

Registro de trabajo, sesión por sesión. Entrada más nueva arriba.

## 2026-11-05 — Puesta en marcha del proyecto

- Extraído `taller-wireframes.zip` en `Desktop\MaqdosMex\taller-wireframes`.
- Proyecto generado con Lovable: TanStack Start + React 19 + Tailwind 4 + shadcn/ui.
  Pantallas: Dashboard, Clientes, Cotizaciones, Órdenes de Trabajo, Inventario.
- Instalación con npm (Bun no está instalado en el equipo). `npm install` OK (528 paquetes).
- `npm run dev` verificado en http://localhost:8080/ — la app carga sin errores.
- VS Code abierto con la carpeta del proyecto.
- `git init` + `.gitignore` nuevo; commit inicial `abf3020` (rama `master`, 76 archivos).
  `node_modules`, `.vscode` y `.env*` excluidos.
- Documentación base creada (README, AGENTS, MEJORAS, CONTRIBUTING, CHANGELOG,
  Docs/ALCANCE, Docs/ARQUITECTURA, Docs/ESTADO, Docs/BITACORA).
- Aclaración al dueño: Golive/Live Server no corre este proyecto (necesita Vite);
  usar `npm run dev` o "Simple Browser" de VS Code con la URL localhost:8080.

**Pendiente para la próxima sesión:** decidir backend/base de datos y alojamiento
(ver `MEJORAS.md`, sección "Decisiones pendientes").
