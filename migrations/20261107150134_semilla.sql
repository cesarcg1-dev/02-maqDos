-- 0012_semilla.sql
-- configuracion
insert into configuracion (nombre_taller, rfc, direccion, telefono, email, moneda, iva_porcentaje, costo_hora_default)
values ('Taller MaqdosMex', 'XAXX010101000', 'Nave industrial, CDMX', '55-0000-0000', 'contacto@maqdosmex.mx', 'MXN', 16.00, 450.00);

-- proveedores
insert into proveedores (nombre, contacto, telefono, email) values
  ('Aceros MX', 'Juan Pérez', '55-1111-1111', 'ventas@acerosmx.mx'),
  ('Ferretería Central', 'María Gómez', '55-2222-2222', 'pedidos@ferreteriacentral.mx'),
  ('Taller externo HORME', 'Ing. Ramírez', '55-3333-3333', 'servicio@horme.mx');

-- clientes
insert into clientes (razon_social, rfc, notas) values
  ('Aceros del Norte', 'AND010101AAA', null),
  ('Plásticos MX', 'PMX020202BBB', null),
  ('Minera Sol', 'MSO030303CCC', null),
  ('Automotriz Bajío', 'ABJ040404DDD', null);

-- contactos (uno principal por cliente)
insert into contactos (cliente_id, nombre, puesto, telefono, email, principal) values
  (1, 'Roberto Díaz', 'Compras', '55-4444-4444', 'rdiaz@acerosnorte.mx', true),
  (2, 'Laura Pérez', 'Ingeniería', '55-5555-5555', 'lperez@plasticosmx.mx', true),
  (3, 'Carlos Sol', 'Mantenimiento', '55-6666-6666', 'csol@minerasol.mx', true),
  (4, 'Ana Bajío', 'Producción', '55-7777-7777', 'abj@automotrizbajio.mx', true);

-- materiales
insert into materiales (nombre, categoria, unidad, stock_actual, stock_minimo, proveedor_id) values
  ('Acero 4140 Ø2"', 'aceros', 'm', 12, 10, 1),
  ('Acero 1018 placa 1/2"', 'aceros', 'pz', 3, 5, 1),
  ('Aluminio 6061 barra', 'aluminios', 'm', 20, 8, 1),
  ('Turcite B lámina', 'plasticos', 'pz', 1, 2, 2),
  ('Nylamid Ø3"', 'plasticos', 'm', 6, 4, 2),
  ('Tornillo Allen M8x25', 'tornilleria', 'pz', 40, 100, 2),
  ('Inserto CBN', 'insertos', 'pz', 8, 5, 3),
  ('Inserto PCD', 'insertos', 'pz', 2, 4, 3);

-- maquinas
insert into maquinas (nombre, tipo, anio, ubicacion, estado, nota_estado, horas_actuales) values
  ('CNC Haas VF-2', 'centros_cnc', 2015, 'nave_a', 'parada', 'Alarma de eje Z desde 08:30', 0),
  ('Torno Mazak QT-200', 'centros_cnc', 2018, 'nave_a', 'mantenimiento', 'Preventivo programado 07:00', 0),
  ('Centro horizontal OKK MC-112', 'centros_cnc', 2020, 'nave_b', 'operativa', null, 0),
  ('Fresadora Bridgeport Serie 1', 'fresadoras', 1998, 'nave_a', 'parada', 'Sin operador asignado', 0),
  ('Torno paralelo 16" × 120"', 'tornos_convencionales', 1995, 'nave_b', 'operativa', null, 0),
  ('Mandrinadora horizontal TOS Varnsdorf', 'mandrinadoras', 2003, 'nave_b', 'operativa', null, 0),
  ('Rectificadora plana Jones & Shipman', 'rectificadoras', 2011, 'nave_a', 'operativa', null, 0);

-- empleados (16)
insert into empleados (nombre, puesto, area, turno, asignacion, fecha_ingreso, tipo_contrato) values
  ('M. Ríos', 'Técnico CNC', 'produccion', 'A', 'OKK MC-112', '2021-11-01', 'planta'),
  ('L. Torres', 'Rectificador', 'produccion', 'A', 'Rectificadora J&S', '2019-11-01', 'planta'),
  ('C. Vega', 'Tornero', 'produccion', 'A', 'Torno paralelo', '2016-11-01', 'planta'),
  ('P. Lara', 'Mandrinador', 'produccion', 'B', 'Mandrinadora TOS', '2022-11-01', 'planta'),
  ('J. Méndez', 'Operador CNC', 'produccion', 'B', 'CNC Haas VF-2', '2024-11-01', 'planta'),
  ('R. Gómez', 'Fresador', 'produccion', 'A', 'Fresadora Bridgeport', '2013-11-01', 'planta'),
  ('E. Núñez', 'Tornero CNC', 'produccion', 'B', 'Torno Mazak QT-200', '2020-11-01', 'planta'),
  ('F. Arriaga', 'Soldador', 'produccion', 'B', 'Área de soldadura', '2023-11-01', 'planta'),
  ('N. Bautista', 'Ayudante general', 'produccion', 'B', 'Apoyo en naves', '2024-11-01', 'eventual'),
  ('A. Salas', 'Técnico de mantenimiento', 'mantenimiento', 'A', 'Todas las máquinas', '2018-11-01', 'planta'),
  ('H. Pineda', 'Almacenista', 'almacen', 'A', 'Almacén de material', '2021-11-01', 'planta'),
  ('G. Serrano', 'Inspector de calidad', 'calidad', 'A', 'Control dimensional', '2022-11-01', 'planta'),
  ('I. Camacho', 'Dibujante / CAM', 'diseno', 'A', 'Oficina técnica', '2025-05-01', 'practicas'),
  ('S. Ortiz', 'Administración', 'administracion', 'A', 'Oficina', '2015-11-01', 'planta'),
  ('D. Robles', 'Comprador', 'compras', 'A', 'Oficina', '2023-11-01', 'planta'),
  ('K. Domínguez', 'Ejecutiva de ventas', 'ventas', 'A', 'Oficina', '2024-11-01', 'planta');

-- ordenes (8)
insert into ordenes (cliente_id, pieza, cantidad_piezas, fecha_inicio, fecha_entrega, prioridad, estado, tecnico_responsable_id) values
  (1, 'Flecha Ø50', 500, '2026-11-01', '2026-11-07', 'media', 'en_proceso', 1),
  (3, 'Buje bronce', 25, '2026-10-28', '2026-11-05', 'alta', 'en_proceso', 3),
  (2, 'Guía Turcite B', 120, '2026-11-02', '2026-11-08', 'media', 'calidad', 3),
  (3, 'Placa de apoyo', 40, '2026-11-03', '2026-11-10', 'baja', 'en_proceso', 4),
  (4, 'Flecha secundaria', 60, '2026-11-04', '2026-11-12', 'media', 'en_proceso', 3),
  (1, 'Placa de aluminio', 200, '2026-11-02', '2026-11-06', 'media', 'terminado', 2),
  (4, 'Herramental estampado', 10, '2026-11-05', '2026-11-14', 'urgente', 'pendiente', 3),
  (2, 'Guía Turcite B (repos.)', 120, '2026-11-06', '2026-11-16', 'media', 'pendiente', 3);

-- orden_operaciones
-- OT-1042 (id 1)
insert into orden_operaciones (orden_id, proceso, secuencia, maquina_id, empleado_id) values
  (1, 'corte', 1, null, 1),
  (1, 'torno', 2, 2, 2),
  (1, 'fresa', 3, 3, 3),
  (1, 'taladro', 4, null, 4),
  (1, 'acabado', 5, 7, 5);
-- OT-1039 (id 2)
insert into orden_operaciones (orden_id, proceso, secuencia, maquina_id, empleado_id) values
  (2, 'corte', 1, null, 1),
  (2, 'torno', 2, 5, 3),
  (2, 'acabado', 3, 7, 5);
-- OT-1043 (id 3)
insert into orden_operaciones (orden_id, proceso, secuencia, maquina_id, empleado_id) values
  (3, 'corte', 1, null, 1),
  (3, 'fresa', 2, 3, 3),
  (3, 'acabado', 3, 7, 5);
-- OT-1045 (id 4)
insert into orden_operaciones (orden_id, proceso, secuencia, maquina_id, empleado_id) values
  (4, 'corte', 1, null, 1),
  (4, 'torno', 2, 2, 2),
  (4, 'taladro', 3, null, 4);
-- OT-1047 (id 5)
insert into orden_operaciones (orden_id, proceso, secuencia, maquina_id, empleado_id) values
  (5, 'corte', 1, null, 1),
  (5, 'fresa', 2, 3, 3);
-- OT-1040 (id 6)
insert into orden_operaciones (orden_id, proceso, secuencia, maquina_id, empleado_id) values
  (6, 'corte', 1, null, 1),
  (6, 'torno', 2, 2, 2),
  (6, 'fresa', 3, 3, 3),
  (6, 'acabado', 4, 7, 5);
-- OT-1050 (id 7)
insert into orden_operaciones (orden_id, proceso, secuencia, maquina_id, empleado_id) values
  (7, 'corte', 1, null, 1),
  (7, 'fresa', 2, 3, 3),
  (7, 'acabado', 3, 7, 5);
-- OT-1051 (id 8)
insert into orden_operaciones (orden_id, proceso, secuencia, maquina_id, empleado_id) values
  (8, 'corte', 1, null, 1),
  (8, 'fresa', 2, 3, 3),
  (8, 'acabado', 3, 7, 5);

-- capturas de ejemplo (OT-1042, corte, 5 días)
insert into capturas (orden_id, operacion_id, empleado_id, fecha, hora, buenas, rechazadas, horas) values
  (1, (select id from orden_operaciones where orden_id=1 and proceso='corte'), 1, '2026-11-02', '08:40', 120, 1, 8),
  (1, (select id from orden_operaciones where orden_id=1 and proceso='corte'), 1, '2026-11-03', '10:15', 110, 0, 8),
  (1, (select id from orden_operaciones where orden_id=1 and proceso='corte'), 1, '2026-11-04', '12:30', 105, 0, 8),
  (1, (select id from orden_operaciones where orden_id=1 and proceso='corte'), 1, '2026-11-05', '14:10', 95, 0, 8),
  (1, (select id from orden_operaciones where orden_id=1 and proceso='corte'), 1, '2026-11-06', '16:20', 70, 0, 8);
