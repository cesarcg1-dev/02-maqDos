# AGENTS.md — Reglas para asistentes de IA

Este archivo indica cómo debe trabajar un asistente de IA en este repositorio.

## Al empezar una sesión

1. Lee `Docs/ESTADO.md` y la última entrada de `Docs/BITACORA.md`.
2. Si algo contradice este archivo, manda lo que diga el dueño del proyecto.

## Qué es este proyecto

Wireframes del sistema de gestión de un taller de maquinado (clientes, cotizaciones,
órdenes de trabajo, inventario y dashboard). **No hay backend ni base de datos
todavía**: todos los datos son ficticios y viven en los propios componentes.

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
- **Identificación de pantallas:** cada pantalla tiene un ID (`P-01`…`P-14`)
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
- Si se toma una decisión técnica importante, anotarla en `MEJORAS.md` o en
  `Docs/ARQUITECTURA.md`.
- **No inventar**: si un dato no está en el código ni en los documentos, preguntar
  o decir que no se sabe.
