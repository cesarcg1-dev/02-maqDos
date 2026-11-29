# Docs/ESTADO.md

Estado actual del proyecto. Actualizar al final de cada sesión de trabajo.

**Última actualización:** 2026-11-28

## Dónde va el trabajo

Proyecto en **Fase 4 (conexión de módulos a la base)**. Las 14 pantallas
existen; los módulos ya conectados a InsForge leen y escriben datos reales, el
resto sigue con datos ficticios hasta su turno.

## Hecho (2026-11-28)

- **Repositorio en GitHub:** el dueño creó `cesarcg1-dev/02-maqDos` (público).
  Se agregó `origin` y se subió la rama local `master` como `main`
  (commit `a69e49b`); tracking `master...origin/main` verificado.
- **Revisión del proyecto:** `npm run test` en verde (1 prueba) y
  `npm run lint` con 0 errores y 7 avisos de Fast Refresh.
- **InsForge pausado:** `projects get` reporta `taller-maqdos` en estado
  `paused`. `projects restore` fue rechazado con `RESTORE_DISABLED`
  (InsForge está cerrando operaciones) y `backups list` no muestra
  respaldos desde la CLI. El backend sigue sin conexión.

## Hecho (2026-11-08)

- **Autenticación real** contra InsForge Auth (`/entrar`, P-01): sesión con
  cookie httpOnly y refresh automático vía `@insforge/sdk`. 5 usuarios de
  prueba con su fila en `public.usuarios`.
- **Clientes** (P-07) conectado: listado desde `clientes` y alta de
  cliente/contacto (P-07.1).
- **Cotizaciones** (P-08) conectado: listado con filtro por estado y alta
  (P-08.1) con subtotal, IVA y total.
- **Órdenes de Trabajo** (P-09) conectado: listado + Kanban por estado y alta
  (P-09.1) con cliente, cotización origen, pieza, fechas y prioridad. Avance
  leído de `v_avance_orden`.
- **Avance de la OT** (P-13) conectado: ruta de `orden_operaciones` y capturas
  reales de `capturas`; rejilla de 14 días calendario anclada a la semana real.
- **Capturar piezas** (P-14) conectado: alta de capturas en `capturas`
  (buenas, rechazadas, horas y nota) y refresco inmediato del avance.
- Verificado en navegador: alta de captura → aparece en Avance y persiste tras
  recargar.

## Hecho (2026-11-06)

- **Backend InsForge probado.** Proyecto `taller-maqdos` (organización Personal,
  región `us-east`, plan gratis). Se validó: SQL desde el CLI, insertar y leer
  filas, y lectura desde el frontend con la llave pública (`anon`) vía REST.
  La tabla de prueba se borró. Base de datos vacía.
- `.insforge/` agregado a `.gitignore` (guarda una llave y no debe subirse).
- **`Docs/MODELO-DATOS.md` creado:** 28 tablas en 8 bloques, diagrama ER,
  reglas de negocio, permisos por rol (RLS), orden de migraciones, índices,
  mapa pantalla → tablas y semilla de la demo.
- **Migraciones aplicadas en InsForge** (`migrations/`): 12 archivos
  (`funciones`, `catalogos`, `usuarios`, `comercial`, `produccion`, `almacen`,
  `personal`, `mantenimiento`, `soporte`, `reglas`, `rls`, `semilla`). Base de
  datos con 28 tablas + vistas `v_avance_orden`, `v_stock_critico`,
  `v_entregas_semana` + triggers de stock, estado y máscaras.
- Semilla cargada: 4 clientes, 8 materiales, 7 máquinas, 16 empleados, 8 OT con
  su ruta de operaciones y 5 capturas de ejemplo.
- **8 decisiones cerradas** (sección 17 del modelo): ID + máscara, IVA
  desglosado, horas solo H:MM, una sucursal, retrabajos en calidad,
  vencimiento de certificaciones, archivos 1 MB/2 por OT, sin borrado.

## Hecho (2026-11-05)

- Proyecto descomprimido en `C:\Users\lench\Desktop\MaqdosMex\taller-wireframes`.
- Dependencias instaladas con npm (528 paquetes; Bun no está instalado).
- Servidor de desarrollo verificado en http://localhost:8080/ (sin errores de consola).
- Repositorio git inicializado; `.gitignore` creado (excluye `node_modules`, `.env`, `.vscode`).
- Primer commit `abf3020` en rama `master` (76 archivos).
- Documentación base creada: README, AGENTS, MEJORAS, CONTRIBUTING, CHANGELOG, Docs/*.
- `Docs/PLAN.md` creado: hoja de ruta por fases (wireframe → pantallas conectadas
  → listado de datos y tablas → backend InsForge/Supabase → integración →
  diseño final → entrega). Estilos siguen en wireframe hasta conectar pantallas.
- **Módulo Maquinaria y Activos** (`/maquinaria`): catálogo de equipos por tipo,
  hoja de vida con línea de tiempo (solicitud ➡️ cotización ➡️ trabajo) y planes
  de mantenimiento preventivo. Sin errores de consola; pruebas en verde.
- `eslint.config.js` creado (config plana de ESLint 9): `npm run lint` funciona
  con **0 errores** y 7 avisos de Fast Refresh (shadcn/ui y `wf.tsx`).
- Principios **Modular · Lazy Load · Progresivo** aplicados: todas las rutas cargan
  bajo demanda (`<modulo>.lazy.tsx`); app ligera en celular verificada.
- **Módulo Producción** (`/produccion`): dashboard del piso — KPIs, avance por OT,
  máquinas ahora, eficiencia por técnico, cola y alertas. Sin errores de consola.
- **Módulo Personal** (`/personal`): dashboard de toda la plantilla — KPIs,
  asistencia del día, carga por técnico, certificaciones, vacaciones/incidencias
  y alertas. Sin errores de consola.
- **Acceso por rol (simulado)**: `/entrar` con 5 usuarios; cada rol ve su
  dashboard y menú filtrado (dueño, operador, gerente, almacén y personal).
  Sin sesión redirige a `/entrar`. Autenticación real pendiente (fase 4).
- **Avance de la OT** (`/avance`, P-13): tabla proceso × día con las piezas
  capturadas, totales, avance 310/500 y vista de tarjetas en celular.
- **Captura de piezas** (`/captura`, P-14): formulario del operador que alimenta
  el avance; ambas pantallas comparten datos en `localStorage`.
- **Órdenes de Trabajo** (`/ordenes`, P-09): listado real y Kanban por etapa,
  con avance calculado desde las capturas, buscador, filtro y "Ver detalle"
  hacia `/avance?ot=…`.
- Inventario de pantallas con IDs en `Docs/PANTALLAS.md` (`P-01` a `P-14`).

## En curso

- **Bloqueante:** backend InsForge pausado sin posibilidad de restauración
  desde la CLI. Falta decidir si se descarga el respaldo desde el dashboard
  y se migra a otro backend antes de seguir conectando módulos.
- Siguiente módulo por conectar después de resolver el backend:
  **Producción** (`/produccion`), que todavía usa datos ficticios.

## Pendiente (ver MEJORAS.md)

- Resolver el backend: InsForge en pausa, restauración cerrada y sin backups
  en la CLI; evaluar descarga desde el dashboard y migración.
- Conectar a la base los módulos restantes: Producción, Personal, Inventario,
  Maquinaria, Calidad/Inspección, Entregas, Reportes y el dashboard del operador.
- Dashboards por rol: `/dashboard/operador` sigue leyendo capturas de
  `localStorage`; debe usar `capturas` de la base.
- Estados de carga/vacío/error homogéneos en todos los módulos.
- Diseño final (fase 6) y pruebas E2E.
