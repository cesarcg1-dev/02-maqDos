-- 0006_almacen.sql
create table solicitudes_material (
  id bigint generated always as identity primary key,
  orden_id bigint not null references ordenes(id) on delete restrict,
  material_id bigint not null references materiales(id) on delete restrict,
  cantidad numeric(12,3) not null check (cantidad > 0),
  unidad text not null check (unidad in ('m','kg','pz')),
  estado text not null default 'por_autorizar' check (estado in ('por_autorizar','por_surtir','surtido','sin_stock','cancelada')),
  solicitado_por bigint references empleados(id) on delete set null,
  creado_en timestamptz not null default now(),
  atendido_en timestamptz
);
create index idx_solicitudes_orden_estado on solicitudes_material (orden_id, estado);

create table reservas_material (
  id bigint generated always as identity primary key,
  orden_id bigint not null references ordenes(id) on delete restrict,
  material_id bigint not null references materiales(id) on delete restrict,
  cantidad numeric(12,3) not null check (cantidad > 0),
  desde date not null,
  hasta date,
  estado text not null default 'activa' check (estado in ('activa','consumida','liberada'))
);

create table movimientos_inventario (
  id bigint generated always as identity primary key,
  material_id bigint not null references materiales(id) on delete restrict,
  tipo text not null check (tipo in ('entrada','salida','ajuste')),
  cantidad numeric(12,3) not null check (cantidad > 0),
  orden_id bigint references ordenes(id) on delete set null,
  proveedor_id bigint references proveedores(id) on delete set null,
  referencia text,
  quien_retira_id bigint references empleados(id) on delete set null,
  nota text,
  creado_por bigint references usuarios(id) on delete set null,
  creado_en timestamptz not null default now()
);
create index idx_movimientos_material_fecha on movimientos_inventario (material_id, creado_en desc);

create table ordenes_compra (
  id bigint generated always as identity primary key,
  mascara text unique not null,
  proveedor_id bigint not null references proveedores(id) on delete restrict,
  fecha_requerida date,
  fecha_llegada_estimada date,
  prioridad text not null default 'normal' check (prioridad in ('normal','urgente')),
  estado text not null default 'por_aprobar' check (estado in ('por_aprobar','confirmada','en_transito','recibida','cancelada')),
  justificacion text,
  creado_por bigint references usuarios(id) on delete set null,
  creado_en timestamptz not null default now(),
  recibida_en timestamptz
);
create trigger trg_ordenes_compra_mascara
  before insert on ordenes_compra
  for each row execute function set_mascara('OC', 'true');

create table compra_lineas (
  id bigint generated always as identity primary key,
  compra_id bigint not null references ordenes_compra(id) on delete cascade,
  material_id bigint not null references materiales(id) on delete restrict,
  cantidad numeric(12,3) not null check (cantidad > 0),
  unidad text not null check (unidad in ('m','kg','pz')),
  costo_unitario numeric(12,2) not null default 0
);
