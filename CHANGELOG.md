# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).
Este proyecto usa versionado [SemVer](https://semver.org/lang/es/).

## [Sin publicar]

### Añadido
- Módulo **Maquinaria y Activos** (`/maquinaria`): catálogo de equipos
  convencionales y CNC con filtro por tipo, aviso de equipos fuera de servicio,
  hoja de vida por máquina (solicitud ➡️ cotización ➡️ trabajo) y planes de
  mantenimiento preventivo. Estilo wireframe, datos ficticios.
- Acceso "Maquinaria" en el menú lateral; botón `.wf-btn` sin salto de línea.
- `Docs/PLAN.md`: plan de fases del proyecto.

### Corregido
- Ninguno.

## [0.1.0] — 2026-11-05

### Añadido
- Wireframes completos del sistema: Dashboard, Clientes (CRM), Cotizaciones,
  Órdenes de Trabajo (Kanban/Lista) e Inventario.
- Stack: TanStack Start + Router + Query, React 19, Tailwind CSS 4, shadcn/ui.
- Documentación base: README, AGENTS, MEJORAS, CONTRIBUTING, CHANGELOG y Docs/
  (ESTADO, BITACORA, ALCANCE, ARQUITECTURA).
- `.gitignore`, `.editorconfig`, `.gitattributes`.
- Primer commit `abf3020` en rama `master`.

### Pendiente
- Backend y persistencia (ver `MEJORAS.md`).
