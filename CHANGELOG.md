# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).
Este proyecto usa versionado [SemVer](https://semver.org/lang/es/).

## [Sin publicar]

### Añadido
- **Módulos conectados a InsForge** (lectura y escritura reales): autenticación
  con `@insforge/sdk`, Clientes (P-07/P-07.1), Cotizaciones (P-08/P-08.1),
  Órdenes de Trabajo (P-09/P-09.1), Avance de la OT (P-13) y Captura de piezas
  (P-14).
- `src/hooks/use-avance-ot.ts`: OT por máscara con su ruta de operaciones,
  capturas reales y `guardarCapturaDB()`.
- Rejilla de avance anclada al lunes de la semana actual (14 días calendario) y
  `HOY` tomado de la fecha real del sistema.

### Añadido
- **`Docs/MODELO-DATOS.md`**: modelo de datos completo para PostgreSQL (26
  tablas, diagrama ER, reglas de negocio, permisos por rol, orden de migraciones,
  índices, mapa pantalla → tablas y semilla de la demo).
- Proyecto **InsForge** `taller-maqdos` creado y verificado (SQL por CLI y lectura
  REST con la llave pública). Base de datos vacía, lista para las migraciones.
- `.insforge/` agregado a `.gitignore` (contiene una llave privada).

### Añadido (pantallas)
- **Órdenes de Trabajo** (`/ordenes`, P-09) con datos reales: listado (OT,
  cliente, pieza, inicio, entrega, piezas, avance y estado) y Kanban por etapa,
  con buscador y filtro; cada fila abre su detalle en `/avance?ot=…`.
- OT-1040, OT-1050 y OT-1051 agregadas al detalle; OT-1043 con capturas de
  ejemplo (90 %); semilla de avance en versión 3.
- Módulo **Maquinaria y Activos** (`/maquinaria`): catálogo de equipos
  convencionales y CNC con filtro por tipo, aviso de equipos fuera de servicio,
  hoja de vida por máquina (solicitud ➡️ cotización ➡️ trabajo) y planes de
  mantenimiento preventivo. Estilo wireframe, datos ficticios.
- Acceso "Maquinaria" en el menú lateral; botón `.wf-btn` sin salto de línea.
- Pantalla **Producción** (`/produccion`): dashboard del piso con KPIs del día,
  avance por OT (barra y semáforo), estado de máquinas ahora, eficiencia por
  técnico, cola de trabajo y alertas de producción; "+ Reportar paro".
  Estilo wireframe, datos ficticios.
- Acceso "Producción" en el menú lateral.
- Pantalla **Personal** (`/personal`): dashboard de toda la plantilla con KPIs del
  día, plantilla activa filtrable por área, asistencia, carga por técnico,
  certificaciones con semáforo, vacaciones/incidencias y alertas; alta de
  empleado, registro de entrada/salida e incidencias. Estilo wireframe.
- Acceso "Personal" en el menú lateral, debajo de Producción.
- **Entrada por usuario simulada** (`/entrar`): tarjetas para dueño, operador,
  gerente de producción, almacén y personal (RH); la sesión se recuerda en el
  navegador.
- **Dashboards por rol**: operador (`/dashboard/operador`), gerente
  (`/dashboard/gerente`) y almacén (`/dashboard/almacen`). El rol de personal
  usa el panel de RH (`/personal`) y el dueño el centro de control (`/`).
- Menú lateral filtrado por rol, botón "Cambiar usuario" y redirección a
  `/entrar` cuando no hay sesión.
- `src/lib/session.ts` y `src/hooks/use-sesion.ts`: catálogo de usuarios y
  sesión local de demostración (sin contraseña).
- `eslint.config.js` (config plana de ESLint 9): `npm run lint` ya funciona
  (0 errores; avisos de Fast Refresh en componentes shadcn/ui y `wf.tsx`).
- `Docs/PANTALLAS.md`: inventario de las pantallas con ID (`P-01`–`P-14`),
  URL, archivos, estado y matriz de acceso por rol.
- **Avance de la OT** (`/avance`, P-13): tabla proceso × día, totales, avance
  total (310 / 500 en la OT-1042), leyenda y tarjetas en celular.
- **Captura de piezas** (`/captura`, P-14): el operador registra piezas buenas,
  rechazadas, horas y nota; la captura actualiza el avance y su dashboard.
- `src/lib/avance.ts` + `src/hooks/use-avance.ts`: ruta de fabricación, capturas
  en `localStorage` (`taller.avance`) y cálculo de avance por proceso.
- Enlaces: Producción → "Ver detalle" con `/avance?ot=…` (abre esa OT); menú con
  "Avance de OT" (dueño, operador, gerente) y "Capturar piezas" (operador).
- Producción muestra las fechas de **inicio** y **entrega** por OT.
- **OT-1039** con ruta y capturas de ejemplo (10 / 25 = 40 %); semilla
  versionada (`taller.avance.version = 2`).
- `Docs/PLAN.md`: plan de fases del proyecto.
- Principios del proyecto documentados en `Docs/ARQUITECTURA.md`:
  **Modular · Lazy Load · Progresivo**.

### Cambiado
- **Code splitting por ruta**: el componente de cada ruta vive en
  `<modulo>.lazy.tsx` (`createLazyFileRoute`); `<modulo>.tsx` conserva ruta y
  metadatos. Cada pantalla se descarga bajo demanda (ligera en celular).

### Corregido
- Desbordamiento horizontal en ventanas angostas: `main` con `min-w-0` y
  `flex-wrap` en el encabezado y las acciones.
- `.wf-tag` con `white-space: nowrap` (las etiquetas ya no se parten).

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
