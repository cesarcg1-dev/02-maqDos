# Docs/BITACORA.md

Registro de trabajo, sesión por sesión. Entrada más nueva arriba.

## 2026-11-05 (noche, 2) — Pantalla Producción (dashboard)

- Nueva ruta `/produccion` (par `produccion.tsx` + `produccion.lazy.tsx`):
  KPIs del día, avance por OT con barra y semáforo, estado de máquinas ahora,
  eficiencia por técnico, cola de trabajo y alertas de producción.
- Menú lateral: "Producción" entre Órdenes e Inventario.
- Accesos: registrar tiempos / nueva OT (a /ordenes) y "+ Reportar paro"
  (formulario de relleno).
- `styles.css`: `.wf-tag` ahora `white-space: nowrap` (las etiquetas ya no se
  parten en dos líneas).
- `wf.tsx`: `main` con `min-w-0` y encabezado/acciones con `flex-wrap` — la
  página ya no se sale de la pantalla en ventanas angostas.
- Verificado en navegador sin errores de consola; `npm run test` en verde.

## 2026-11-05 (noche) — Principios: Modular, Lazy Load, Progresivo

- Definidos los principios del proyecto en `Docs/ARQUITECTURA.md` y `AGENTS.md`.
- "Progresivo" según el dueño: la app debe ser ligera al abrirla en celular;
  un operador no debe descargar toda la app para subir su formulario.
- Las 6 rutas convertidas a **code splitting por ruta**: componente en
  `<modulo>.lazy.tsx` (`createLazyFileRoute`), `head` en `<modulo>.tsx`.
  `routeTree.gen.ts` emite `import()` dinámico (verificado).
- Verificado en navegador: las 6 rutas abren sin errores de consola;
  `npm run test` en verde.
- Regla para rutas nuevas documentada: crear siempre el par `.tsx` + `.lazy.tsx`;
  librerías pesadas solo con `import()` bajo demanda.

## 2026-11-05 (tarde) — Módulo Maquinaria y Activos

- Nueva ruta `/maquinaria`: catálogo de equipos (filtro por tipo: tornos
  convencionales, fresadoras, centros CNC, mandrinadoras, rectificadoras),
  aviso de equipos fuera de servicio, hoja de vida por máquina con línea de
  tiempo Solicitud ➡️ Cotización ➡️ Trabajo, y planes de mantenimiento
  preventivo (con vencidas destacadas).
- Datos de relleno consistentes con el dashboard (Haas VF-2, Mazak QT-200,
  Bridgeport). Formularios de alta/programación sin guardar (wireframe).
- Menú lateral: nuevo acceso "Maquinaria". `routeTree.gen.ts` se regeneró solo.
- `styles.css`: `.wf-btn` ahora `white-space: nowrap` (los botones ya no se
  parten en varias líneas).
- Verificado en navegador sin errores de consola; `npm run test` en verde.
- `npm run lint` sigue roto: falta `eslint.config.js` (no viene en el export de
  Lovable). Pendiente de decidir si se crea.
- Documentación actualizada: ALCANCE, ARQUITECTURA, ESTADO, MEJORAS, CHANGELOG.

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
