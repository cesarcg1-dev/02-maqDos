-- 0005_produccion.sql
create table ordenes (
  id bigint generated always as identity primary key,
  mascara text unique not null,
  cliente_id bigint not null references clientes(id) on delete restrict,
  cotizacion_id bigint references cotizaciones(id) on delete set null,
  pieza text not null,
  descripcion text,
  cantidad_piezas integer not null check (cantidad_piezas > 0),
  fecha_inicio date,
  fecha_entrega date not null,
  prioridad text not null default 'media' check (prioridad in ('baja','media','alta','urgente')),
  estado text not null default 'pendiente' check (estado in ('pendiente','en_proceso','calidad','terminado','cancelada')),
  tecnico_responsable_id bigint references empleados(id) on delete set null,
  notas text,
  creado_por bigint references usuarios(id) on delete set null,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  check (fecha_inicio is null or fecha_entrega >= fecha_inicio)
);
create trigger trg_ordenes_mascara
  before insert on ordenes
  for each row execute function set_mascara('OT', 'true');
create trigger trg_ordenes_actualizado
  before update on ordenes
  for each row execute function set_actualizado_en();

create table orden_operaciones (
  id bigint generated always as identity primary key,
  orden_id bigint not null references ordenes(id) on delete cascade,
  proceso text not null check (proceso in ('corte','torno','fresa','taladro','acabado')),
  secuencia integer not null,
  maquina_id bigint references maquinas(id) on delete set null,
  empleado_id bigint references empleados(id) on delete set null,
  notas text,
  unique (orden_id, proceso),
  unique (orden_id, secuencia),
  unique (orden_id, id)
);

create table capturas (
  id bigint generated always as identity primary key,
  orden_id bigint not null references ordenes(id) on delete restrict,
  operacion_id bigint not null references orden_operaciones(id) on delete restrict,
  empleado_id bigint not null references empleados(id) on delete restrict,
  fecha date not null,
  hora time(0),
  buenas integer not null default 0 check (buenas >= 0),
  rechazadas integer not null default 0 check (rechazadas >= 0),
  horas numeric(5,2) not null default 0,
  nota text,
  estado text not null default 'vigente' check (estado in ('vigente','corregida','anulada')),
  corrige_a_id bigint references capturas(id) on delete set null,
  motivo_correccion text,
  creado_por bigint references usuarios(id) on delete set null,
  creado_en timestamptz not null default now(),
  check (corrige_a_id is null or motivo_correccion is not null)
);
create index idx_capturas_orden_fecha on capturas (orden_id, fecha);
create index idx_capturas_empleado_fecha on capturas (empleado_id, fecha);

-- FK compuesta: operacion_id debe pertenecer a orden_id
alter table capturas
  add constraint fk_capturas_operacion_orden
  foreign key (orden_id, operacion_id)
  references orden_operaciones (orden_id, id);

create table paros_maquina (
  id bigint generated always as identity primary key,
  maquina_id bigint not null references maquinas(id) on delete restrict,
  orden_id bigint references ordenes(id) on delete set null,
  motivo text not null,
  inicio timestamptz not null,
  fin timestamptz,
  reportado_por bigint references usuarios(id) on delete set null,
  creado_en timestamptz not null default now()
);

create table calidad_inspecciones (
  id bigint generated always as identity primary key,
  orden_id bigint not null references ordenes(id) on delete restrict,
  fecha date not null default current_date,
  inspector_id bigint references empleados(id) on delete set null,
  piezas_inspeccionadas integer not null default 0 check (piezas_inspeccionadas >= 0),
  piezas_rechazadas integer not null default 0 check (piezas_rechazadas >= 0),
  resultado text not null check (resultado in ('aprobada','rechazada','con_retrabajo')),
  notas text,
  creado_en timestamptz not null default now()
);
