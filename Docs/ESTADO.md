# Docs/ESTADO.md

Estado actual del proyecto. Actualizar al final de cada sesión de trabajo.

**Última actualización:** 2026-11-06

## Dónde va el trabajo

Proyecto en **Fase 3 (modelo de datos)**. Las 14 pantallas existen y navegan con
datos ficticios; el modelo de datos ya está documentado y el backend de prueba
(InsForge) está creado y vacío.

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

- Nada en curso (modelo y migraciones listos; base de datos con datos de ejemplo).

## Pendiente (ver MEJORAS.md)

- Autenticacion real: 5 usuarios creados en InsForge Auth + filas en `usuarios`
  (dueño, operador, gerente, RH, almacén). Login real en `/entrar`.
- Siguiente: conectar módulos a la base (empezando por Clientes).
- Conectar modulos a la base (empezando por Clientes y luego OT/Avance/Captura).
- Fundamentos P0: layout responsivo, estados de carga/vacio/error.
- Diseno final (fase 6) y pruebas E2E.
