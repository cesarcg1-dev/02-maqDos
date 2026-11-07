# MEJORAS.md — Hoja de ruta y pendientes

De wireframes (esqueleto visual con datos ficticios) a sistema real de gestión del taller.
Marcar con `[x]` lo terminado. Prioridad: **P0** = antes de funcionalidad ·
**P1** = funcionalidad del negocio · **P2** = calidad y entrega.

## Decisiones pendientes (bloquean varios P0)

- [ ] **Backend / base de datos**: Supabase, PocketBase, API propia u otro.
- [ ] **Alojamiento**: Vercel, Netlify, VPS propio o instalación local en el taller.
- [ ] **Nombre definitivo del producto** (hoy el `package.json` dice `tanstack_start_ts`).
- [ ] **Autenticación y roles**: ¿quién usa el sistema y con qué permisos?
      (oficina / producción / calidad / solo el dueño)
- [ ] **Licencia** del repositorio.

## P0 — Fundamentos

- [ ] Modelo de datos: clientes, contactos, oportunidades, cotizaciones, líneas de
      cotización, órdenes de trabajo, movimientos de tiempo y material, materiales,
      máquinas, técnicos, proveedores.
- [ ] Variables de entorno y `.env.example` (sin secretos en el repo).
- [ ] Layout real responsivo: sidebar colapsable en móvil.
- [ ] Estados de **carga, vacío y error** en cada pantalla.
- [ ] Catálogos maestros: máquinas y técnicos reales del taller.

## P1 — Por módulo

### Dashboard
- [ ] KPIs reales: OT por estado, entregas próximos 7 días, entregas atrasadas.
- [ ] Alertas de máquinas desde la base de datos (parada / mantenimiento).
- [ ] Mini-gráficas reales (recharts ya está instalado).

### Clientes (CRM)
- [ ] CRUD completo de clientes y contactos (hoy el alta no guarda nada).
- [ ] Buscador y filtro por oportunidad funcionando de verdad.
- [ ] Pipeline de oportunidades (Prospecto → Negociación → Ganada) con arrastre o botones.
- [ ] Historial de trabajos por cliente, vinculado a OT reales.

### Cotizaciones
- [ ] Folio automático (COT-xxx).
- [ ] Cálculo del total: horas × tarifa + materiales, con subtotal/IVA/total.
- [ ] Alta dinámica de líneas de material (hoy es un renglón fijo de relleno).
- [ ] Generar **PDF** de cotización y enviar por correo.
- [ ] Convertir cotización aceptada → orden de trabajo.

### Órdenes de Trabajo
- [ ] Kanban real con cambio de estado (Pendiente → En proceso → Control de calidad → Terminado).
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
- [ ] Guardar capturas en base de datos (hoy viven en `localStorage`).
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
