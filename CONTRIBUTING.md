# CONTRIBUTING.md

Cómo trabajar en este repositorio.

## Requisitos

- Node.js 24+ y npm 11+
- Editor con ESLint y Prettier (VS Code recomendado)

## Puesta en marcha

```sh
npm install
npm run dev      # http://localhost:8080/
```

> No usar Golive / Live Server; la app se compila con Vite.

## Flujo de trabajo

1. Crear una rama por tarea: `git checkout -b feat/nombre-corto`
   (`feat/`, `fix/`, `docs/`, `chore/`).
2. Hacer cambios **pequeños y enfocados**: una tarea a la vez.
3. Antes de commit:
   ```sh
   npm run format
   npm run lint
   npm run test
   ```
4. Commits en español, en minúsculas, con tipo:
   `feat: alta de clientes` · `fix: cálculo de total en cotización` · `docs: bitácora`
5. El dueño del proyecto revisa y sube los cambios; nadie hace `push` sin su orden.

## Reglas del repo

- No editar `src/routeTree.gen.ts` (se autogenera).
- No tocar `src/components/ui/` (shadcn/ui) salvo necesidad justificada.
- No añadir plugins a `vite.config.ts` que ya incluya `@lovable.dev/vite-tanstack-config`
  (provoca plugins duplicados y errores).
- Interfaz y documentación en **español**.
- Alias `@/` = `src/`.
- Sin secretos ni `.env` en el repo.
- Al terminar una tarea, actualizar `Docs/BITACORA.md` y `Docs/ESTADO.md`.

## Estilo de código

- TypeScript estricto; preferir tipos explícitos en props y retornos públicos.
- Componentes de función; hooks arriba, sin lógica pesada en el JSX.
- Tailwind para estilos; evitar CSS suelto salvo el tema en `styles.css`.
