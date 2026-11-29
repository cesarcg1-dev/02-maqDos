## 2026-11-28 (6) — M-01: landing page pública

- El dueño pidió usar como referencia `C:\Users\lench\Desktop\01-mttoMexApp\mttoMex`.
  Su landing es HTML estático con hero oscuro, acento naranja, secciones de
  servicios, cuatro pasos, beneficios y CTA; se adaptó al estilo wireframe de
  este proyecto React/Tailwind.
- Nueva ruta pública `/landing` con ID **P-15**: `src/routes/landing.tsx`
  (ruta y `head`) y `src/routes/landing.lazy.tsx` (componente). Incluye hero,
  tres módulos, cuatro pasos, beneficios, CTA a `/entrar` y pie `P-15`.
- Se registró en la tabla `PANTALLAS` de `src/components/wf.tsx` y en
  `Docs/PANTALLAS.md`; se añadió un enlace desde `/entrar`. Se actualizaron
  `AGENTS.md`, `Docs/ARQUITECTURA.md`, `README.md` y `Docs/ESTADO.md` a 15
  pantallas. M-01 quedó marcado como terminado en `MEJORAS.md`.
- `npm run build` regeneró `src/routeTree.gen.ts` y compiló el chunk
  `landing.lazy` sin errores. `test` y `lint` en verde.
- Con autorización del dueño se desplegó en Vercel:
  `dpl_6gLWByuP53TFmJ6S6gXHWzB6FJYR`, aliasado a
  `https://02maqdos.vercel.app`. Verificado `/landing`: HTTP 200, H1 y pie
  correctos, sin errores de consola.

## 2026-11-28 (5) — Landing page en la hoja de ruta; MEJORAS.md → ROADMAP.md

- Se agregó en P2 la tarea de crear la **landing page pública** del proyecto
  (beneficios, capturas y enlace a `/entrar`), con la decisión pendiente de si
  vive en este proyecto de Vercel o en un sitio aparte.
- El dueño pidió cambiar el nombre de `MEJORAS.md` a `ROADMAP.md` en la raíz.
  Se hizo con `git mv` para conservar el historial y se actualizaron todas las
  referencias en `AGENTS.md`, `CHANGELOG.md`, `README.md`, `Docs/ALCANCE.md`,
  `Docs/ESTADO.md`, `Docs/PANTALLAS.md` y esta bitácora. No hubo cambios de código.

## 2026-11-28 (4) — Variables de InsForge en Vercel

- El usuario reportó "contraseña incorrecta" en `https://02maqdos.vercel.app/entrar`.
  El bundle publicado no contenía `VITE_INSFORGE_URL` ni
  `VITE_INSFORGE_ANON_KEY`: la prueba con una cuenta válida mostró
  `POST http://localhost:7130/api/auth/sessions` con `ERR_CONNECTION_REFUSED`.
  El mensaje genérico de `iniciarSesion()` enmascaraba el error de red.
- El dueño inició sesión en la CLI de Vercel (`cesarcg1-6147`). Se enlazó el
  directorio a `chacdev/02maqdos` y se cargaron ambas variables en
  production, preview y development, leyendo los valores de `.env.local` sin
  mostrarlos en el chat.
- Con autorización explícita se ejecutó `vercel --prod --yes`: despliegue
  `dpl_ai7sN71Q7Ysi4WNxTcTdsd3dvD72`, aliasado a `https://02maqdos.vercel.app`.
- Repetida la prueba en navegador: login → `/`, `POST /api/auth/sessions` y
  consulta a `usuarios` en 200 contra `x7c68fi7.us-east.insforge.app`, sin
  errores de consola.
- `vercel link` añadió `.vercel` y `.env*` a `.gitignore`. Se actualizaron
  ESTADO.md y BITACORA.md.

## 2026-11-28 (3) — Login verificado en navegador

- Se levantó `npm run dev` y se probó `/entrar` con Chrome headless mediante
  `playwright-core` instalado en una carpeta temporal (no se tocó `package.json`).
- Contraseña incorrecta: la API devolvió 401 y la pantalla mostró "Correo o
  contraseña incorrectos".
- Login de `cesarcg1@gmail.com` (dueno): redirección a `/`, sesión con rol
  `dueno` en `localStorage` y 4 clientes reales en `/clientes`.
- Login de `ope@prueba.com` (operador): redirección a `/dashboard/operador`.
- Llamadas a `/api/auth/*` y `/api/database/records/*` del proyecto nuevo en
  200 (salvo el 401 esperado); sin errores JS. Se actualizaron ESTADO.md y
  BITACORA.md.

## 2026-11-28 (2) — Backend InsForge nuevo y usuarios de prueba

- Se creó `taller-maqdos-2026` (ID `d7c69d34-af9b-45f3-8eeb-2a709e03a47b`,
  `us-east`, `nano`, activo) y quedó enlazado al directorio; reemplaza al
  proyecto pausado. La CLI instaló skills, amplió `.gitignore` y añadió la
  sección InsForge en `AGENTS.md`.
- `.env.local` apunta a la URL y llave anónima nuevas; `src/lib/insforge.ts`
  perdió el fallback del proyecto viejo. `test`, `lint` y `build` en verde.
- `db migrations up --all`: 12 migraciones aplicadas. Verificado: 28 tablas,
  3 vistas; semilla con 4 clientes, 16 empleados, 8 OT, 26 operaciones y
  5 capturas.
- Revisado `20261119_020336.sql.gz`: 5 usuarios en `auth.users` y
  `public.usuarios`, más datos extra. No se restauró el dump completo para no
  traer secretos ni tablas de sistema del proyecto viejo.
- Creados 5 usuarios de Auth con contraseñas nuevas guardadas en
  `.insforge/usuarios-prueba.json` (ignorado). Verificación por correo
  desactivada para pruebas; 5/5 logins correctos.
- Se actualizaron ESTADO.md, BITACORA.md y AGENTS.md con este registro.

## 2026-11-28 (1) — Proyecto en GitHub; InsForge pausado

- Revisión inicial: Fase 4, 6 módulos conectados; `npm run test` (1 prueba)
  y `npm run lint` (0 errores, 7 avisos de Fast Refresh) en verde; git sin
  cambios en `master`.
- El dueño creó el repo público `cesarcg1-dev/02-maqDos`. Se agregó `origin`
  y se ejecutó `git push -u origin master:main`; GitHub quedó en `a69e49b`
  con tracking `master...origin/main`. No se crearon commits nuevos.
- `npx -y @insforge/cli projects get`: `taller-maqdos` en estado `paused`.
- `projects restore` falló con `RESTORE_DISABLED: InsForge is winding down:
  restores are closed`; `backups list` → `No backups found`. Sin cambios en
  la base; el proyecto sigue sin backend activo.
- Se actualizaron ESTADO.md y BITACORA.md con este registro.

## 2026-11-08 (10) — Diagrama del modelo en archivo aparte

- `Docs/Diagrama-Modelo-Datos.md`: solo el bloque Mermaid del mapa general
  (mismas 34 relaciones), listo para pegar en draw.io o mermaid.live.
- `Docs/modelo-datos.png` y `Docs/modelo-datos.svg`: render del mismo diagrama.
- Referencia agregada en `Docs/MODELO-DATOS.md`.

## 2026-11-08 (9) — Avance de la OT y Captura conectados

- `src/hooks/use-avance-ot.ts`: carga una OT por máscara con su ruta
  (`orden_operaciones`), capturas reales, nombres de empleado y máquina, y el
  avance de `v_avance_orden`. Incluye `guardarCapturaDB()`.
- `/avance` (P-13): rejilla proceso × día calculada en el cliente con las
  capturas de la base; totales, avance y últimas capturas.
- `/captura` (P-14): alta real de capturas (fecha, piezas buenas/rechazadas,
  horas, nota) y recarga inmediata del resumen.
- Rejilla de días: 14 días calendario anclados al lunes de la semana actual;
  `HOY` ahora es la fecha real del sistema (antes fija en 2026-11-06).
- Verificado en navegador: alta de captura → aparece en Avance (512 piezas
  acumuladas) y persiste tras recargar.

## 2026-11-07 (8) — Modulo Ordenes de Trabajo conectado

- `src/hooks/use-ordenes.ts`: carga ordenes + clientes + cotizaciones + v_avance_orden.
- `/ordenes`: listado real y Kanban por estado, alta de OT (P-09.1) con cliente,
  cotizacion origen, pieza, fechas y prioridad.
- Avance mostrado desde la vista de la base.
- Verificado end-to-end: alta + persistencia tras recargar.

## 2026-11-07 (7) — Modulo Cotizaciones conectado

- `src/hooks/use-cotizaciones.ts`: carga cotizaciones + clientes (join client-side).
- `/cotizaciones`: listado real con filtro por estado, alta de cotizacion (P-08.1)
  con calculo de subtotal/IVA/total.
- Verificado end-to-end: alta + persistencia tras recargar.

## 2026-11-07 (6) — Sub-IDs para formularios (P-XX.y)

- `FormPanel` gana prop `id`; muestra el sub-ID en su pie (ej. "P-07.1 · Alta de cliente").
- `/clientes` pasa `id="P-07.1 · Alta de cliente"` al modal de alta.
- Convencion documentada en PANTALLAS.md, ARQUITECTURA.md y AGENTS.md.

## 2026-11-07 (5) — Fix alta de cliente y auth con SDK

- Auth y acceso a datos migrados a `@insforge/sdk` (refresh automatico via
  cookie httpOnly); evita el 401 al recargar.
- `FormPanel` gana prop `hideFooter`; `/clientes` usa boton submit real dentro
  del formulario (antes el "Guardar" solo cerraba el panel).
- Verificado end-to-end: alta de cliente, listado actualizado y persistente
  tras recargar.

## 2026-11-07 (4) — Pie de pagina en todas las pantallas

- `Shell` (`src/components/wf.tsx`) renderiza al final un pie con el ID y la
  ruta de la pantalla actual, usando la tabla `PANTALLAS` y `useLocation`.
- `/entrar` (P-01) lo incluye a mano.
- Documentado en AGENTS.md, ARQUITECTURA.md y PANTALLAS.md para que las
  nuevas pantallas registren su ID y lo muestren automaticamente.

## 2026-11-07 (3) — Modulo Clientes conectado

- `src/lib/db.ts`: helpers select/insert/update contra la REST de InsForge.
- `src/hooks/use-clientes.ts`: carga clientes + contacto principal.
- `/clientes`: listado real desde la base, alta de cliente y contacto.
- Lint y build OK.

## 2026-11-07 (2) — Autenticacion real

- 5 usuarios creados en InsForge Auth (cesarcg1@gmail.com, ope@prueba.com,
  pro@prueba.com, rh@preueba.com, alm@prueba.com) con contrasena de prueba.
- Filas espejo en `public.usuarios` con rol y empleado_id.
- `src/lib/auth.ts`: login real contra `/api/auth/sessions`, token en
  localStorage, lectura de rol desde `usuarios`.
- `/entrar` ahora es formulario de login real (email/contraseña).
- `session.cerrarSesion` limpia también el token.
- `.env.local` con prefijo `VITE_*` además del `NEXT_PUBLIC_*`.
- Verificado end-to-end: login + lectura de `usuarios` con el token.

## 2026-11-07 — Migraciones aplicadas en InsForge

- 12 migraciones escritas en `migrations/` y aplicadas con `insforge db migrations up`:
  funciones, catalogos, usuarios, comercial, produccion, almacen, personal,
  mantenimiento, soporte, reglas, rls, semilla.
- Base de datos con 28 tablas, 3 vistas (`v_avance_orden`, `v_stock_critico`,
  `v_entregas_semana`) y triggers de stock, estado de OT y mascaras.
- Semilla cargada: 4 clientes, 8 materiales, 7 maquinas, 16 empleados, 8 OT con
  su ruta de operaciones y 5 capturas de ejemplo (OT-1042).
- 8 decisiones del modelo cerradas (seccion 17 de MODELO-DATOS.md).

## 2026-11-06 (noche, 3) — Backend de prueba y modelo de datos

- Se probó **InsForge** como backend (decisión del dueño: probar antes de
  comprometerse). Proyecto `taller-maqdos` creado en la organización Personal,
  región `us-east`, plan gratis.
- Pruebas hechas y aprobadas: `create table` por CLI, `insert`, `select`, y
  lectura desde el frontend con la llave pública `anon` por REST. Al final se
  borró la tabla de prueba; la base quedó vacía.
- `.insforge/` agregado a `.gitignore` porque `project.json` guarda una llave
  privada.
- **`Docs/MODELO-DATOS.md`** escrito: convenciones, diagrama ER, 28 tablas en
  8 bloques (acceso, catálogos, comercial, producción, almacén, personal,
  mantenimiento, soporte), reglas de negocio (avance por proceso, cambio de
  estado de la OT, stock por movimientos), matriz de permisos por rol, orden de
  11 migraciones, índices, mapa pantalla → tablas y semilla de la demo.
- Se documentaron 8 dudas abiertas antes de escribir SQL (sección 17).
- No se creó ninguna tabla de negocio todavía.

## 2026-11-06 (noche, 2) — Listado real de órdenes de trabajo

- Pantalla **P-09 Órdenes de Trabajo** (`/ordenes`) conectada a los datos reales:
  - **Lista** con OT, cliente, pieza, inicio, entrega, piezas, avance calculado,
    estado y "Ver detalle".
  - **Kanban** por estado (Pendiente, En proceso, Calidad, Terminado) con avance
    y enlace a la OT.
  - Buscador por OT/cliente/pieza y filtro por estado; KPIs de OT abiertas,
    en piso, en calidad y terminadas.
- Cada "Ver detalle" abre `/avance?ot=…` con esa orden.
- Se agregaron al detalle las OT que solo existían en el Kanban:
  - **OT-1040** (Aceros del Norte, 200 piezas, terminada, 100 %).
  - **OT-1050** (Automotriz Bajío, herramental, 10 piezas, pendiente).
  - **OT-1051** (Plásticos MX, guía Turcite de reposición, 120 piezas, pendiente).
- **OT-1043** con capturas de ejemplo: 108 / 120 = 90 % (etapa Calidad).
- La OT-1039 pasa de "Terminado" a "En proceso": su avance real es 40 %.
- `estado` agregado a `OrdenAvance`; semilla en versión 3 para resembrar la demo.
- Verificado en navegador: 8 OT, filtro Pendiente (2), búsqueda "1043" (1),
  Kanban con 4 columnas, "Ver detalle" de OT-1050 abre 0 / 10; sin errores.
- `npx tsc --noEmit`, `npm run test`, `npm run lint` (0 errores) y
  `npm run build` en verde.

## 2026-11-06 (noche) — Avance de la OT y captura de piezas

- Pantalla **P-13 Avance de la OT** (`/avance`): tabla proceso × día de dos
  semanas hábiles, operador y máquina por fila, piezas por celda (`·` en espera,
  `—` no aplica aún), totales por proceso y por día, avance total
  (310 / 500) y tarjetas en celular.
- Pantalla **P-14 Capturar piezas** (`/captura`): el operador registra OT,
  proceso, fecha, piezas buenas, rechazadas, horas y nota; ve el avance por
  proceso y las últimas capturas, con borrar y "Reiniciar demo".
- `src/lib/avance.ts`: ruta de fabricación por OT, calendario, capturas y
  cálculo de avance (manda el proceso más atrasado). Persistencia en
  `localStorage` (`taller.avance`).
- `src/hooks/use-avance.ts`: estado compartido y eventos `taller:avance` /
  `storage`, para que las tres pantallas se actualicen sin recargar.
- Enlaces: Producción → "Ver detalle"; menú con "Avance de OT" (dueño, operador,
  gerente) y "Capturar piezas" (operador). El dashboard del operador ahora
  muestra el registro real de la OT y su botón abre `/captura`.
- Producción muestra **fecha de inicio** y **fecha de entrega** por OT; el enlace
  "Ver detalle" abre esa orden en P-13 con `/avance?ot=…`. El selector de P-13
  cambia la OT y actualiza la URL.
- **OT-1039** agregada a la ruta de fabricación con capturas de ejemplo
  (10 / 25 = 40 %), para que su detalle desde Producción cuadre con la tabla.
- Semilla versionada (`taller.avance.version = 2`): al cambiar los ejemplos, la
  demo vieja se reemplaza sola.
- La tabla proceso × día se muestra desde 640 px; debajo, tarjetas por proceso.
- Verificado: captura → avance (310 → 315 / 500), persistencia tras recargar,
  Producción → "Ver detalle" de OT-1039 (10 / 25 = 40 %), selector a OT-1045
  (0 / 40), tabla visible a 735 px sin desbordamiento, sin errores de consola.
- `npx tsc --noEmit`, `npm run test`, `npm run lint` (0 errores) y
  `npm run build` en verde. Chunks de 2.0–2.3 KB gzip por pantalla.

## 2026-11-06 (tarde, 3) — Inventario de pantallas

- Creado `Docs/PANTALLAS.md`: árbol de las 12 pantallas con ID (`P-01`–`P-12`),
  URL, archivos, estado y matriz de acceso por rol; incluye las piezas de
  sistema (`L-01`, `L-02`) y la regla para asignar IDs a pantallas nuevas.
- Enlazado desde `Docs/ARQUITECTURA.md`, `Docs/ESTADO.md` y `CHANGELOG.md`.

## 2026-11-06 (tarde, 2) — Lint operativo

- Creado `eslint.config.js` (config plana de ESLint 9) con reglas recomendadas
  de JavaScript/TypeScript, hooks de React y aviso de Fast Refresh; ignora
  `routeTree.gen.ts` y carpetas de build (`.output`, `.nitro`, `.tanstack`, `.wrangler`).
- `npm run lint` ya funciona: **0 errores** y 7 avisos de Fast Refresh en
  componentes de `src/components/ui/` y `wf.tsx` (inofensivos; shadcn/ui no se
  modifica). Código de salida 0.
- No se instaló nada nuevo: las dependencias ya estaban en `devDependencies`.
- Se retiró de `ROADMAP.md` la tarea pendiente de crear la configuración.

## 2026-11-06 (tarde) — Entrada por usuario y dashboards por rol

- Pantalla `/entrar` (par `entrar.tsx` + `entrar.lazy.tsx`): tarjetas para
  dueño, operador, gerente de producción, almacén y personal (RH). Demo sin
  contraseña; el rol se guarda en `localStorage`.
- Nuevos dashboards por rol, con el patrón Modular + Lazy Load:
  - `/dashboard/operador`: mi OT, tareas del día, piezas, asistencia y avisos.
  - `/dashboard/gerente`: entregas comprometidas, indicadores de planta,
    máquinas, carga del personal y alertas.
  - `/dashboard/almacen`: stock crítico, solicitudes por OT, movimientos,
    material reservado y órdenes de compra.
- `src/lib/session.ts` y `src/hooks/use-sesion.ts`: catálogo de usuarios y
  sesión local.
- `Shell`: menú filtrado por rol, usuario actual, botón "Cambiar usuario" y
  redirección a `/entrar` sin sesión.
- Verificado en navegador: los 5 roles entran a su dashboard, sin errores de
  consola ni desbordamiento; `npm run test` y `npm run build` en verde.

## 2026-11-06 — Pantalla Personal (dashboard)

- Nueva ruta `/personal` (par `personal.tsx` + `personal.lazy.tsx`): KPIs del día,
  plantilla activa de todo el taller filtrable por área, asistencia del día,
  carga y horas por técnico, capacitación/certificaciones con semáforo,
  vacaciones/permisos/incidencias y alertas de personal.
- Acciones: alta de empleado, registro de entrada/salida y registro de
  incidencia (formularios de relleno).
- Menú lateral: "Personal" entre Producción e Inventario.
- Verificado en navegador sin errores de consola ni desbordamiento horizontal;
  `npm run test` en verde.
- Servidor de desarrollo relanzado en `http://localhost:8080/` (8080 y 8081
  estaban ocupados por procesos viejos; se cerraron).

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
(ver `ROADMAP.md`, sección "Decisiones pendientes").
