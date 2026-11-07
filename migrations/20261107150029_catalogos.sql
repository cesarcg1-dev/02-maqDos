-- 0002_catalogos.sql

-- configuracion (una sola fila)
create table configuracion (
  id bigint generated always as identity primary key,
  mascara text unique,
  nombre_taller text,
  rfc text,
  direccion text,
  telefono text,
  email text,
  moneda text not null default 'MXN',
  iva_porcentaje numeric(5,2) not null default 16.00,
  costo_hora_default numeric(10,2) not null default 0,
  turno_a_entrada time(0) not null default '07:00',
  turno_a_salida time(0) not null default '15:00',
  turno_b_entrada time(0) not null default '15:00',
  turno_b_salida time(0) not null default '23:00',
  hora_limite_retardo_min integer not null default 10,
  actualizado_en timestamptz not null default now()
);
-- configuracion no lleva máscara (no se cita por código), pero id automático.
-- (mascara queda nullable y sin trigger)

-- proveedores
create table proveedores (
  id bigint generated always as identity primary key,
  mascara text unique not null,
  nombre text not null,
  contacto text,
  telefono text,
  email text,
  notas text,
  activo boolean not null default true,
  creado_en timestamptz not null default now()
);
create trigger trg_proveedores_mascara
  before insert on proveedores
  for each row execute function set_mascara('PRO', 'false');

-- clientes
create table clientes (
  id bigint generated always as identity primary key,
  mascara text unique not null,
  razon_social text not null,
  rfc text,
  notas text,
  activo boolean not null default true,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create trigger trg_clientes_mascara
  before insert on clientes
  for each row execute function set_mascara('CLI', 'false');
create trigger trg_clientes_actualizado
  before update on clientes
  for each row execute function set_actualizado_en();

-- contactos
create table contactos (
  id bigint generated always as identity primary key,
  cliente_id bigint not null references clientes(id) on delete restrict,
  nombre text not null,
  puesto text,
  telefono text,
  email text,
  principal boolean not null default false,
  activo boolean not null default true
);
create unique index uq_contactos_principal
  on contactos (cliente_id) where principal = true;

-- materiales
create table materiales (
  id bigint generated always as identity primary key,
  mascara text unique not null,
  nombre text not null,
  categoria text not null check (categoria in ('aceros','aluminios','plasticos','tornilleria','insertos')),
  unidad text not null check (unidad in ('m','kg','pz')),
  stock_actual numeric(12,3) not null default 0,
  stock_minimo numeric(12,3) not null default 0,
  proveedor_id bigint references proveedores(id) on delete set null,
  activo boolean not null default true,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create trigger trg_materiales_mascara
  before insert on materiales
  for each row execute function set_mascara('MAT', 'false');
create trigger trg_materiales_actualizado
  before update on materiales
  for each row execute function set_actualizado_en();

-- maquinas
create table maquinas (
  id bigint generated always as identity primary key,
  mascara text unique not null,
  nombre text not null,
  tipo text not null check (tipo in ('tornos_convencionales','fresadoras','centros_cnc','mandrinadoras','rectificadoras','otra')),
  anio integer,
  ubicacion text check (ubicacion in ('nave_a','nave_b','exterior')),
  estado text not null default 'operativa' check (estado in ('operativa','parada','mantenimiento')),
  nota_estado text,
  horas_actuales numeric(10,1) not null default 0,
  proveedor_servicio_id bigint references proveedores(id) on delete set null,
  activo boolean not null default true
);
create trigger trg_maquinas_mascara
  before insert on maquinas
  for each row execute function set_mascara('MAQ', 'false');

-- empleados
create table empleados (
  id bigint generated always as identity primary key,
  mascara text unique not null,
  nombre text not null,
  puesto text,
  area text not null check (area in ('produccion','mantenimiento','almacen','calidad','diseno','administracion','compras','ventas')),
  turno text check (turno in ('A','B','mixto')),
  asignacion text,
  fecha_ingreso date,
  tipo_contrato text check (tipo_contrato in ('planta','eventual','por_obra','practicas')),
  telefono text,
  contacto_emergencia text,
  observaciones text,
  activo boolean not null default true,
  creado_en timestamptz not null default now()
);
create trigger trg_empleados_mascara
  before insert on empleados
  for each row execute function set_mascara('EMP', 'false');
