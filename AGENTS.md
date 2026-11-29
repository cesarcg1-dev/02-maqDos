# AGENTS.md — Reglas para asistentes de IA

Este archivo indica cómo debe trabajar un asistente de IA en este repositorio.

## Al empezar una sesión

1. Lee `Docs/ESTADO.md` y la última entrada de `Docs/BITACORA.md`.
2. Si algo contradice este archivo, manda lo que diga el dueño del proyecto.

## Qué es este proyecto

Wireframes del sistema de gestión de un taller de maquinado (clientes, cotizaciones,
órdenes de trabajo, inventario y dashboard). El backend es **InsForge**
(`taller-maqdos-2026`, región `us-east`): hay base de datos y autenticación reales.
Los módulos aún no conectados siguen con datos ficticios en los componentes.

## Comandos

- Instalar: `npm install`
- Desarrollo: `npm run dev` → http://localhost:8080/
- Pruebas: `npm run test` · Lint: `npm run lint` · Formato: `npm run format`
- **No usar Golive / Live Server.**

## Reglas de código

- **Modular, Lazy Load, Progresivo** (ver `Docs/ARQUITECTURA.md`): una ruta
  nueva son **dos archivos** — `<modulo>.tsx` (ruta + `head`) y
  `<modulo>.lazy.tsx` (componente, `createLazyFileRoute`). La app debe sentirse
  ligera en celular: nada de dependencias pesadas importadas de forma
  estática; si hacen falta, `import()` bajo demanda.
- **Identificación de pantallas:** cada pantalla tiene un ID (`P-01`…`P-15`)
  registrado en `Docs/PANTALLAS.md` y un pie de página con su número y ruta
  (ver `Docs/ARQUITECTURA.md` → "Identificación de pantallas"). Una ruta nueva
  se registra en ambos lugares y en la tabla `PANTALLAS` de
  `src/components/wf.tsx` para que el pie aparezca automáticamente.
- **Sub-pantallas (formularios y modales):** se numeran `P-XX.y` (ej.
  `P-07.1`) y se muestran en el pie del `FormPanel` pasando `id="P-07.1 · Alta
  de cliente"`. Se registran en `Docs/PANTALLAS.md` → "Sub-pantallas".
- TypeScript estricto; alias `@/` apunta a `src/`.
- **No editar `src/routeTree.gen.ts`** (se autogenera).
- **No añadir plugins duplicados en `vite.config.ts`** (TanStack/Vite ya los incluye;
  ver el comentario del propio archivo).
- Los componentes de `src/components/ui/` son shadcn/ui: no modificarlos salvo
  necesidad justificada.
- Los componentes de `src/components/wf.tsx` son los del wireframe (Shell, Box,
  Table, Field, FormPanel...). Úsalos mientras no exista el diseño final.
- La interfaz está en **español**; mantenerla así.
- Estilos con Tailwind CSS 4; tema en `src/styles.css`.

## Flujo de trabajo

- Cambios pequeños y enfocados; no mezclar estilo con lógica ni con datos.
- Antes de dar por terminado: `npm run test` y `npm run lint`.
- Commits en español, mensajes claros (`tipo: descripción`, ej. `feat: alta de clientes`).
- **No hacer `git push` ni publicar nada sin orden explícita del dueño.**
- No subir secretos ni `.env` al repo (ya lo bloquea `.gitignore`).

## Documentación

- Al terminar una tarea relevante, actualizar `Docs/BITACORA.md` y `Docs/ESTADO.md`.
- Si se toma una decisión técnica importante, anotarla en `ROADMAP.md` o en
  `Docs/ARQUITECTURA.md`.
- **No inventar**: si un dato no está en el código ni en los documentos, preguntar
  o decir que no se sabe.

<!-- INSFORGE:START -->
## InsForge backend

This project uses [InsForge](https://insforge.dev): an all-in-one, open-source Postgres-based backend (BaaS) that gives this app a database, authentication, file storage, edge functions, realtime, an AI model gateway, and payments through one platform.

- **Project:** **taller-maqdos-2026** (API base `https://x7c68fi7.us-east.insforge.app`)
- **Skills:** these InsForge skills are installed for supported coding agents. Reach for them before implementing any InsForge feature instead of guessing the API:
  - `insforge`: app code with the `@insforge/sdk` client (database CRUD, auth, storage, edge functions, realtime, AI, email, and Stripe payments).
  - `insforge-cli`: backend and infrastructure via the `insforge` CLI (projects, SQL, migrations, RLS policies, storage buckets, functions, secrets, payment setup, schedules, deploys).
  - `insforge-debug`: diagnosing failures (SDK/HTTP errors, RLS denials, auth and OAuth issues) and running security or performance audits.
  - `insforge-integrations`: wiring external auth providers (Clerk, Auth0, WorkOS, Better Auth, etc.) for JWT-based RLS, or the OKX x402 payment facilitator.
  - `find-skills`: discovering additional skills on demand.
- **Credentials:** app code reads keys from `.env.local`; the CLI reads `.insforge/project.json`. Never hardcode or commit keys.

Key patterns:

- Database inserts take an array: `insert([{ ... }])`.
- Reference users with `auth.users(id)`; use `auth.uid()` in RLS policies.
- For storage uploads, persist both the returned `url` and `key`.
<!-- INSFORGE:END -->
