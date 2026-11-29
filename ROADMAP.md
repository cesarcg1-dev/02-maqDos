# ROADMAP.md — Hoja de ruta y pendientes

De wireframes (esqueleto visual con datos ficticios) a sistema real de gestión del taller.
Marcar con `[x]` lo terminado. Prioridad: **P0** = antes de funcionalidad ·
**P1** = funcionalidad del negocio · **P2** = calidad y entrega.

## Decisiones pendientes (bloquean varios P0)

- [x] **Backend de prueba: InsForge.** Proyecto `taller-maqdos` creado
      (us-east, plan gratis) y verificado por CLI y REST. Base vacía.
- [ ] **Backend definitivo para producción**: se decide tras escribir las
      migraciones y probar respaldos en InsForge.
- [ ] **Alojamiento**: Vercel, Netlify, VPS propio o instalación local en el taller.
- [ ] **Nombre definitivo del producto** (hoy el `package.json` dice `tanstack_start_ts`).
- [ ] **Autenticación y roles**: ¿quién usa el sistema y con qué permisos?
      (oficina / producción / calidad / solo el dueño)
- [ ] **Licencia** del repositorio.

## Pantallas pendientes (Fase 2)

- [ ] **Perfil del usuario**: datos de la cuenta, puesto y cambio de contraseña.
- [ ] **Usuarios y permisos**: alta de usuarios, asignación de rol y módulos permitidos.
- [ ] **Configuración del taller**: datos generales, tarifas, procesos y unidades.
- [ ] **Catálogos maestros**: altas/ediciones de máquinas, técnicos, materiales y proveedores.
- [ ] **Calidad**: inspecciones y checklist por OT (hoy solo se menciona en el detalle).
- [ ] **Proveedores y compras**: órdenes de compra y recepción de material.
- [ ] **Reportes**: productividad, entregas, inventario y costos (con exportación).
- [ ] **Ayuda / manual de uso** dentro de la aplicación.
- [ ] **Página "sin permiso" (403)**, además del 404 y la página de error actuales.

## P0 — Fundamentos

- [x] Modelo de datos: documentado en `Docs/MODELO-DATOS.md` (28 tablas, ER,
      reglas, RLS, orden de migraciones).
- [x] Migraciones aplicadas en InsForge: 12 archivos en `migrations/`. Base con
      28 tablas, 3 vistas y triggers. Semilla cargada.
- [ ] Variables de entorno y `.env.example` (sin secretos en el repo).
      Hoy `.env.local` trae `NEXT_PUBLIC_*`; en Vite deben ser `VITE_*`.
- [ ] Autenticación real y políticas RLS por rol.
- [ ] Layout real responsivo: sidebar colapsable en móvil.
- [ ] Estados de **carga, vacío y error** en cada pantalla.
- [ ] Catálogos maestros: máquinas y técnicos reales del taller.

## P1 — Por módulo

### Dashboard
- [ ] KPIs reales: OT por estado, entregas próximos 7 días, entregas atrasadas.
- [ ] Alertas de máquinas desde la base de datos (parada / mantenimiento).
- [ ] Mini-gráficas reales (recharts ya está instalado).

### Clientes (CRM)
- [x] Alta de clientes y contactos guardando en la base (P-07.1).
- [ ] CRUD completo de clientes y contactos (editar y dar de baja con rastro).
- [ ] Buscador y filtro por oportunidad funcionando de verdad.
- [ ] Pipeline de oportunidades (Prospecto → Negociación → Ganada) con arrastre o botones.
- [ ] Historial de trabajos por cliente, vinculado a OT reales.

### Cotizaciones
- [x] Folio automático por trigger (COT-26-001…).
- [x] Cálculo del total con subtotal, IVA (16 %) y total.
- [ ] Cálculo del costo: horas × tarifa + materiales.
- [ ] Alta dinámica de líneas de material (hoy es un renglón fijo de relleno).
- [ ] Generar **PDF** de cotización y enviar por correo.
- [ ] Convertir cotización aceptada → orden de trabajo.

### Órdenes de Trabajo
- [x] Listado y Kanban leyendo `ordenes`, con alta real (P-09.1).
- [ ] Cambio de estado desde el Kanban (Pendiente → En proceso → Calidad → Terminado).
- [ ] Asignación de máquina y técnico responsable.
- [ ] Registro real de tiempos (inicio/fin, piezas buenas/rechazadas por técnico).
- [ ] Descuento automático de material al registrar consumo.
- [ ] Checklist de control de calidad.
- [ ] Imprimir orden de trabajo y hoja de ruta.

### Inventario
- [ ] Movimientos de entrada / salida / ajuste, vinculados a OT.
- [ ] Alertas de stock mínimo automáticas y configurables.
- [ ] Proveedores y último costo de compra.
- [ ] Reporte de valor de inventario.

### Maquinaria y Activos
- [ ] CRUD real de equipos (alta/baja/edición, historial de estado).
- [ ] Hoja de vida vinculada: solicitudes de servicio → cotizaciones de
      reparación → trabajos ejecutados, por máquina.
- [ ] Planes de preventivo con calendario real y aviso de próximas/vencidas.
- [ ] Vincular las alertas del dashboard con el estado real de las máquinas.

### Producción
- [ ] KPIs reales desde OT y registro de tiempos (piezas, rechazos, cumplimiento).
- [ ] Avance por OT en tiempo real.
- [ ] Reportar paro vinculado a máquina + OT; aviso automático a mantenimiento.
- [ ] Eficiencia por técnico/máquina calculada, no capturada.
- [ ] Alertas enlazadas con inventario (material faltante) y planos pendientes.

### Personal
- [ ] CRUD real de empleados (alta/baja/edición, expediente y antigüedad).
- [ ] Checador real de entrada/salida; cálculo automático de retardos y horas extra.
- [ ] Asistencia del mes calculada desde los registros, no capturada.
- [ ] Certificaciones con aviso automático 30 días antes de vencer.
- [ ] Vacaciones: saldo de días por empleado y flujo de aprobación.
- [ ] Incidencias vinculadas a nómina y a la carga de trabajo de Producción.
- [ ] Evaluación de fin de período de prueba.

### Avance y captura
- [x] Guardar capturas en la base y calcular el avance con ellas (P-13/P-14).
- [ ] El dashboard del operador (`/dashboard/operador`) todavía lee de `localStorage`.
- [ ] Hacer que **Producción** (`/produccion`) tome el avance real de cada OT en
      vez de los porcentajes fijos de la maqueta.
- [ ] Ruta de fabricación editable por OT (procesos, máquina y operador).
- [ ] El operador solo puede capturar en sus procesos y en la fecha de hoy.
- [ ] Validar que las piezas no excedan lo planeado y que el flujo entre
      procesos sea consecuente (no se puede fresar más de lo cortado).
- [ ] Aprobar o corregir capturas desde el panel del gerente (bitácora de cambios).
- [ ] Conectar los tiempos capturados con nómina y con el costo real de la OT.
- [ ] Exportar el avance de la OT a PDF/Excel para el cliente.

### Acceso por rol
- [ ] Sustituir la sesión simulada (`localStorage`) por autenticación real con
      contraseña y usuarios en base de datos.
- [ ] Permisos por ruta en el servidor, no solo menú filtrado en el cliente.
- [ ] Bitácora de accesos y cierre de sesión por inactividad.
- [ ] Permisos finos por módulo (ver / editar / eliminar) según el puesto.

### Reportes y exportación
- [ ] Exportar tablas a CSV / Excel.
- [ ] Reporte de productividad por técnico y por máquina.

## P2 — Calidad y entrega

- [ ] **Landing page pública** del proyecto: presentación del sistema para el
      taller (beneficios, capturas y enlace a `/entrar`). Falta decidir si vive
      en este mismo proyecto de Vercel o en un sitio aparte.
- [ ] Pruebas unitarias del cálculo de cotización y de los KPIs.
- [ ] Ampliar `src/test/app-routing.test.tsx` a todas las rutas.
- [ ] CI en GitHub Actions: `lint` + `test` + `build`.
- [ ] Reporte de errores en producción (ya existe `lovable-error-reporting` como base).
- [ ] Logo e identidad del taller (hoy dice “[ LOGO TALLER ]”).
- [ ] Renombrar `package.json` (`name`, `version`, `description`).
- [ ] Respaldo periódico de la base de datos.
- [ ] Documentar alcance y garantías con el cliente/taller.

## Regla de avance

Un módulo a la vez, en este orden sugerido: **Clientes → Cotizaciones → OT →
Inventario → Dashboard** (las OT dependen de cotizaciones; el dashboard de todo lo demás).
