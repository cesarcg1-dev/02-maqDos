# Docs/ALCANCE.md

Qué es este sistema, qué incluye hoy y qué no. Derivado de los wireframes
existentes en `src/routes/`.

## Qué es

Herramienta de gestión interna para un taller de maquinado: control de clientes
(CRM), cotizaciones, órdenes de trabajo (OT), inventario de materiales y un
tablero de control.

## Qué incluye hoy (wireframes, datos ficticios)

### Dashboard — `/`
- KPIs: OT activas, cotizaciones pendientes, entregas a tiempo / atrasadas.
- Alertas del día de máquinas (parada / mantenimiento, motivo y desde qué hora).
- Accesos rápidos: nueva cotización, nueva OT, nuevo cliente, nuevo material,
  registrar tiempos.
- Estado de entregas de los próximos 7 días (OT, cliente, pieza, entrega, estado).

### Clientes — `/clientes`
- Tabla de empresas: contacto directo, teléfono/email, número de oportunidades.
- Panel de oportunidades en 3 etapas: Prospecto / Negociación / Ganada.
- Alta de cliente (razón social, RFC, contacto, puesto, teléfono, email).
- Historial de trabajos por cliente (OT, fecha, descripción, monto, estado).

### Cotizaciones — `/cotizaciones`
- Contadores por estado: Borrador / Enviada / Aceptada / Rechazada.
- Tabla con filtros: folio, cliente, concepto, monto, fecha, estado.
- Alta de cotización: cliente, contacto, descripción, cantidad, estimación
  (horas diseño, horas maquinado, costo/hora), material necesario
  (líneas dinámicas), apoyo requerido del cliente (grúa, montacargas,
  extensiones, permisos) y notas.
- Total estimado (cálculo aún ficticio).

### Órdenes de Trabajo — `/ordenes`
- **Listado real** de OT: cliente, pieza, fechas de inicio y entrega, piezas,
  avance calculado con las capturas, estado y enlace "Ver detalle".
- Buscador por OT/cliente/pieza y filtro por estado; indicadores de OT abiertas,
  en piso, en calidad y terminadas.
- Tablero **Kanban**: Pendiente → En proceso → Calidad → Terminado
  (con vista Lista alternativa).
- Tarjeta de OT: cliente, pieza, entrega, avance y enlace a su detalle.
- Alta/detalle de OT: cotización de origen, prioridad, fecha de entrega,
  máquina asignada, técnico responsable, materiales asignados vs. stock y planos
  (arrastre de PDF/DWG/STEP).
- Registrar tiempos: técnico, inicio/fin, piezas buenas/rechazadas, material
  consumido y observaciones.

### Inventario — `/inventario`
- Alertas de stock mínimo (comparando existencias contra mínimo por material).
- Tabla con buscador y filtro por categoría: Aceros, Aluminios, Plásticos
  ingeniería, Tornillería, Insertos de corte.
- Alta de material: nombre, categoría, stock actual/mínimo, unidad, proveedor.

### Maquinaria y Activos — `/maquinaria`
- Catálogo de equipos convencionales y CNC, filtrable por tipo (tornos
  convencionales, fresadoras, centros CNC, mandrinadoras, rectificadoras).
- Aviso de equipos fuera de servicio (PARADA / MANTENIMIENTO).
- **Hoja de vida por máquina**: línea de tiempo cronológica
  Solicitud ➡️ Cotización ➡️ Trabajos de mantenimiento ejecutados.
- **Planes de mantenimiento preventivo**: tareas programadas ordenadas por
  próxima fecha (con vencidas destacadas), frecuencia y responsable.
- Alta de equipo y programar mantenimiento (formularios de relleno).

### Producción — `/produccion`
- KPIs del día: OT en proceso, piezas buenas/rechazadas, avance vs programa, paros de máquina.
- Avance por OT: máquina, técnico, barra de progreso, entrega y semáforo.
- Estado de máquinas en tiempo real (operando / parada / mantenimiento, minutos de paro).
- Eficiencia por técnico: piezas buenas, rechazadas, horas y cumplimiento.
- Cola de trabajo (próximas OT por entregar) y alertas de producción
  (material faltante, planos sin liberar, retrabajos, atrasos).
- Reporte de paro de máquina (formulario de relleno, sin guardar).

### Personal — `/personal`
- KPIs del día: personal presente, horas trabajadas, asistencia del mes e incidencias.
- Aviso de personal fuera de turno (falta, vacaciones, incapacidad).
- **Plantilla activa de todo el taller** (producción, mantenimiento, almacén,
  calidad, diseño, administración, compras y ventas), filtrable por área.
- Asistencia del día: entrada/salida, retardos y horas extra.
- Carga y horas por técnico: OT asignadas, horas registradas vs. meta y ocupación.
- Capacitación y certificaciones con semáforo (vigente / por vencer / vencida).
- Vacaciones, permisos e incidencias (período, días y estado).
- Alertas de personal (certificación vencida, falta sin justificar, exceso de
  horas extra, fin de período de prueba).
- Alta de empleado, registro de entrada/salida y registro de incidencia
  (formularios de relleno, sin guardar).

### Acceso por usuario y dashboards por rol — `/entrar` y `/dashboard/*`
- Pantalla de **entrada simulada** (`/entrar`): tarjetas para dueño, operador,
  gerente de producción, almacén y personal (RH). La elección se guarda en el
  navegador (`localStorage`); todavía no hay contraseña ni backend.
- Cada rol entra directo a su dashboard y ve un **menú filtrado** a sus módulos:
  - **Dueño** → `/` (Centro de Control): todos los módulos.
  - **Operador** → `/dashboard/operador`: mi OT, tareas del día, piezas
    registradas, mi asistencia y avisos.
  - **Gerente de producción** → `/dashboard/gerente`: entregas comprometidas,
    indicadores de planta, máquinas, carga del personal y alertas.
  - **Almacén** → `/dashboard/almacen`: stock crítico, solicitudes de material
    por OT, movimientos, material reservado y órdenes de compra.
  - **Personal (RH)** → `/personal`: panel de toda la plantilla.
- Sin sesión, cualquier pantalla redirige a `/entrar`; el botón "Cambiar
  usuario" cierra la sesión simulada.

### Avance de la OT — `/avance`
- Avance de una orden **proceso por proceso** (corte, torno, fresa, taladro,
  acabado) y **día por día**, en formato de tabla tipo Gantt.
- Cada fila muestra proceso, máquina y operador; cada celda, las piezas hechas
  ese día (`·` = en espera, `—` = no aplica aún).
- Avance total = piezas que pasaron por toda la ruta ÷ piezas de la orden;
  barra de progreso y leyenda.
- Selector de OT, totales por proceso y por día, y vista de tarjetas en celular.
- Se llega desde Producción ("Ver avance") y desde el menú (dueño, operador y
  gerente).

### Captura de piezas — `/captura`
- Formulario del operador: OT, proceso, fecha, piezas buenas, rechazadas, horas
  y nota. El operador asignado se toma de la ruta de la orden.
- Al guardar, la captura actualiza el avance de la OT y el dashboard del
  operador.
- Muestra el avance por proceso de la orden y las últimas 10 capturas, con
  opción de borrar y de restaurar los datos de la demo.
- Sin backend: las capturas se guardan en el navegador (`localStorage`).

## Qué NO incluye (hoy)

- Persistencia real (todo se pierde al recargar).
- Autenticación, usuarios y permisos.
- Cálculo de cotización, folios automáticos, PDFs y envío de correo.
- Descuento automático de inventario y vinculación cotización → OT.
- Facturación/CFDI, nómina, contabilidad.
- Multi-sucursal, multi-empresa, aplicación móvil nativa.
- Reportes exportables (CSV/Excel/PDF) — ver `ROADMAP.md`.

## Reglas del negocio detectadas en los wireframes

- Las OT nacen de cotizaciones aceptadas (campo "Cotización origen").
- El material se asigna a la OT y se descuenta del inventario al consumirse.
- Una OT pasa por control de calidad antes de darse por terminada.
- El stock mínimo genera alerta y aparece destacado en el dashboard/inventario.

## Supuestos y dudas abiertas

- ¿Cuántos usuarios y con qué roles usarán el sistema?
- ¿Quién administra catálogos (máquinas, materiales, técnicos)?
- ¿Moneda y redondeo de cotizaciones? (todo está en $ genéricos)
