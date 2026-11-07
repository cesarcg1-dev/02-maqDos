-- 0011_rls.sql

-- Helpers
create or replace function current_usuario_id()
returns bigint
language sql
stable
security definer
as $$
  select id from usuarios where auth_id = auth.uid() limit 1
$$;

create or replace function current_rol()
returns text
language sql
stable
security definer
as $$
  select rol from usuarios where auth_id = auth.uid() limit 1
$$;

create or replace function current_empleado_id()
returns bigint
language sql
stable
security definer
as $$
  select empleado_id from usuarios where auth_id = auth.uid() limit 1
$$;

-- Macro: enable RLS on all tables
alter table usuarios enable row level security;
alter table empleados enable row level security;
alter table clientes enable row level security;
alter table contactos enable row level security;
alter table proveedores enable row level security;
alter table materiales enable row level security;
alter table maquinas enable row level security;
alter table oportunidades enable row level security;
alter table cotizaciones enable row level security;
alter table cotizacion_materiales enable row level security;
alter table ordenes enable row level security;
alter table orden_operaciones enable row level security;
alter table capturas enable row level security;
alter table paros_maquina enable row level security;
alter table calidad_inspecciones enable row level security;
alter table solicitudes_material enable row level security;
alter table reservas_material enable row level security;
alter table movimientos_inventario enable row level security;
alter table ordenes_compra enable row level security;
alter table compra_lineas enable row level security;
alter table checadas enable row level security;
alter table incidencias enable row level security;
alter table certificaciones enable row level security;
alter table empleado_certificaciones enable row level security;
alter table mantenimiento_eventos enable row level security;
alter table mantenimiento_planes enable row level security;
alter table archivos enable row level security;
alter table configuracion enable row level security;

-- Helper boolean checks
-- dueno: full access everywhere.
-- We'll create policies per table.

-- usuarios: dueno todo; otros leen su fila.
create policy usuarios_dueno_all on usuarios for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy usuarios_self_read on usuarios for select
  using (id = current_usuario_id());

-- empleados: dueno todo; rh todo; gerente/almacen/operador leen; operador lee su fila.
create policy empleados_dueno_all on empleados for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy empleados_rh_all on empleados for all
  using (current_rol() = 'rh') with check (current_rol() = 'rh');
create policy empleados_read on empleados for select
  using (current_rol() in ('gerente','almacen','operador'));

-- clientes
create policy clientes_dueno_all on clientes for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy clientes_gerente_read on clientes for select
  using (current_rol() = 'gerente');

-- contactos
create policy contactos_dueno_all on contactos for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy contactos_gerente_read on contactos for select
  using (current_rol() = 'gerente');

-- oportunidades
create policy oportunidades_dueno_all on oportunidades for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy oportunidades_gerente_read on oportunidades for select
  using (current_rol() = 'gerente');

-- cotizaciones
create policy cotizaciones_dueno_all on cotizaciones for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy cotizaciones_gerente_read on cotizaciones for select
  using (current_rol() = 'gerente');

-- cotizacion_materiales
create policy cotizacion_materiales_dueno_all on cotizacion_materiales for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy cotizacion_materiales_gerente_read on cotizacion_materiales for select
  using (current_rol() = 'gerente');

-- proveedores
create policy proveedores_dueno_all on proveedores for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy proveedores_gerente_read on proveedores for select
  using (current_rol() = 'gerente');
create policy proveedores_almacen_all on proveedores for all
  using (current_rol() = 'almacen') with check (current_rol() = 'almacen');

-- materiales
create policy materiales_dueno_all on materiales for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy materiales_gerente_read on materiales for select
  using (current_rol() = 'gerente');
create policy materiales_operador_read on materiales for select
  using (current_rol() = 'operador');
create policy materiales_almacen_all on materiales for all
  using (current_rol() = 'almacen') with check (current_rol() = 'almacen');

-- maquinas
create policy maquinas_dueno_all on maquinas for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy maquinas_gerente_all on maquinas for all
  using (current_rol() = 'gerente') with check (current_rol() = 'gerente');
create policy maquinas_operador_read on maquinas for select
  using (current_rol() = 'operador');
create policy maquinas_almacen_read on maquinas for select
  using (current_rol() = 'almacen');
create policy maquinas_rh_read on maquinas for select
  using (current_rol() = 'rh');

-- ordenes
create policy ordenes_dueno_all on ordenes for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy ordenes_gerente_all on ordenes for all
  using (current_rol() = 'gerente') with check (current_rol() = 'gerente');
create policy ordenes_operador_read on ordenes for select
  using (current_rol() = 'operador' and tecnico_responsable_id = current_empleado_id());
create policy ordenes_almacen_read on ordenes for select
  using (current_rol() = 'almacen');
create policy ordenes_rh_read on ordenes for select
  using (current_rol() = 'rh');

-- orden_operaciones
create policy oo_dueno_all on orden_operaciones for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy oo_gerente_all on orden_operaciones for all
  using (current_rol() = 'gerente') with check (current_rol() = 'gerente');
create policy oo_operador_read on orden_operaciones for select
  using (current_rol() = 'operador');
create policy oo_almacen_read on orden_operaciones for select
  using (current_rol() = 'almacen');
create policy oo_rh_read on orden_operaciones for select
  using (current_rol() = 'rh');

-- capturas: operador inserta/lee las suyas; dueno todo; gerente lee.
create policy capturas_dueno_all on capturas for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy capturas_gerente_read on capturas for select
  using (current_rol() = 'gerente');
create policy capturas_operador_insert on capturas for insert
  with check (current_rol() = 'operador' and empleado_id = current_empleado_id());
create policy capturas_operador_read on capturas for select
  using (current_rol() = 'operador' and empleado_id = current_empleado_id());
create policy capturas_operador_update on capturas for update
  using (current_rol() = 'operador' and empleado_id = current_empleado_id())
  with check (current_rol() = 'operador' and empleado_id = current_empleado_id());

-- paros_maquina
create policy paros_dueno_all on paros_maquina for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy paros_gerente_all on paros_maquina for all
  using (current_rol() = 'gerente') with check (current_rol() = 'gerente');
create policy paros_operador_insert on paros_maquina for insert
  with check (current_rol() = 'operador');
create policy paros_operador_read on paros_maquina for select
  using (current_rol() = 'operador');

-- calidad_inspecciones
create policy calidad_dueno_all on calidad_inspecciones for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy calidad_gerente_all on calidad_inspecciones for all
  using (current_rol() = 'gerente') with check (current_rol() = 'gerente');
create policy calidad_operador_read on calidad_inspecciones for select
  using (current_rol() = 'operador');

-- solicitudes_material
create policy solmat_dueno_all on solicitudes_material for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy solmat_gerente_read on solicitudes_material for select
  using (current_rol() = 'gerente');
create policy solmat_operador_read on solicitudes_material for select
  using (current_rol() = 'operador');
create policy solmat_almacen_all on solicitudes_material for all
  using (current_rol() = 'almacen') with check (current_rol() = 'almacen');

-- reservas_material
create policy resmat_dueno_all on reservas_material for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy resmat_gerente_read on reservas_material for select
  using (current_rol() = 'gerente');
create policy resmat_operador_read on reservas_material for select
  using (current_rol() = 'operador');
create policy resmat_almacen_all on reservas_material for all
  using (current_rol() = 'almacen') with check (current_rol() = 'almacen');

-- movimientos_inventario
create policy movinv_dueno_all on movimientos_inventario for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy movinv_gerente_read on movimientos_inventario for select
  using (current_rol() = 'gerente');
create policy movinv_almacen_all on movimientos_inventario for all
  using (current_rol() = 'almacen') with check (current_rol() = 'almacen');

-- ordenes_compra
create policy oc_dueno_all on ordenes_compra for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy oc_gerente_read on ordenes_compra for select
  using (current_rol() = 'gerente');
create policy oc_almacen_all on ordenes_compra for all
  using (current_rol() = 'almacen') with check (current_rol() = 'almacen');

-- compra_lineas
create policy cl_dueno_all on compra_lineas for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy cl_gerente_read on compra_lineas for select
  using (current_rol() = 'gerente');
create policy cl_almacen_all on compra_lineas for all
  using (current_rol() = 'almacen') with check (current_rol() = 'almacen');

-- checadas
create policy checadas_dueno_all on checadas for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy checadas_gerente_read on checadas for select
  using (current_rol() = 'gerente');
create policy checadas_operador_insert on checadas for insert
  with check (current_rol() = 'operador' and empleado_id = current_empleado_id());
create policy checadas_operador_read on checadas for select
  using (current_rol() = 'operador' and empleado_id = current_empleado_id());
create policy checadas_rh_all on checadas for all
  using (current_rol() = 'rh') with check (current_rol() = 'rh');
create policy checadas_almacen_read on checadas for select
  using (current_rol() = 'almacen');

-- incidencias
create policy incidencias_dueno_all on incidencias for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy incidencias_gerente_read on incidencias for select
  using (current_rol() = 'gerente');
create policy incidencias_operador_insert on incidencias for insert
  with check (current_rol() = 'operador' and empleado_id = current_empleado_id());
create policy incidencias_operador_read on incidencias for select
  using (current_rol() = 'operador' and empleado_id = current_empleado_id());
create policy incidencias_rh_all on incidencias for all
  using (current_rol() = 'rh') with check (current_rol() = 'rh');

-- certificaciones
create policy cert_dueno_all on certificaciones for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy cert_gerente_read on certificaciones for select
  using (current_rol() = 'gerente');
create policy cert_operador_read on certificaciones for select
  using (current_rol() = 'operador');
create policy cert_almacen_read on certificaciones for select
  using (current_rol() = 'almacen');
create policy cert_rh_all on certificaciones for all
  using (current_rol() = 'rh') with check (current_rol() = 'rh');

-- empleado_certificaciones
create policy ec_dueno_all on empleado_certificaciones for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy ec_gerente_read on empleado_certificaciones for select
  using (current_rol() = 'gerente');
create policy ec_operador_read on empleado_certificaciones for select
  using (current_rol() = 'operador');
create policy ec_almacen_read on empleado_certificaciones for select
  using (current_rol() = 'almacen');
create policy ec_rh_all on empleado_certificaciones for all
  using (current_rol() = 'rh') with check (current_rol() = 'rh');

-- mantenimiento_eventos
create policy me_dueno_all on mantenimiento_eventos for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy me_gerente_all on mantenimiento_eventos for all
  using (current_rol() = 'gerente') with check (current_rol() = 'gerente');
create policy me_operador_read on mantenimiento_eventos for select
  using (current_rol() = 'operador');
create policy me_rh_read on mantenimiento_eventos for select
  using (current_rol() = 'rh');

-- mantenimiento_planes
create policy mp_dueno_all on mantenimiento_planes for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy mp_gerente_all on mantenimiento_planes for all
  using (current_rol() = 'gerente') with check (current_rol() = 'gerente');
create policy mp_operador_read on mantenimiento_planes for select
  using (current_rol() = 'operador');
create policy mp_rh_read on mantenimiento_planes for select
  using (current_rol() = 'rh');

-- archivos
create policy archivos_dueno_all on archivos for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy archivos_gerente_all on archivos for all
  using (current_rol() = 'gerente') with check (current_rol() = 'gerente');
create policy archivos_operador_read on archivos for select
  using (current_rol() = 'operador');
create policy archivos_almacen_read on archivos for select
  using (current_rol() = 'almacen');

-- configuracion
create policy configuracion_dueno_all on configuracion for all
  using (current_rol() = 'dueno') with check (current_rol() = 'dueno');
create policy configuracion_gerente_read on configuracion for select
  using (current_rol() = 'gerente');
