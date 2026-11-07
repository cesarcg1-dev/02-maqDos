-- 0004_comercial.sql
create table oportunidades (
  id bigint generated always as identity primary key,
  cliente_id bigint not null references clientes(id) on delete restrict,
  titulo text not null,
  descripcion text,
  monto_estimado numeric(12,2),
  etapa text not null default 'prospecto' check (etapa in ('prospecto','negociacion','ganada','perdida')),
  fecha_cierre date,
  notas text,
  creado_por bigint references usuarios(id) on delete set null,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create trigger trg_oportunidades_actualizado
  before update on oportunidades
  for each row execute function set_actualizado_en();

create table cotizaciones (
  id bigint generated always as identity primary key,
  mascara text unique not null,
  cliente_id bigint not null references clientes(id) on delete restrict,
  contacto_id bigint references contactos(id) on delete set null,
  descripcion text not null,
  cantidad integer not null default 1 check (cantidad > 0),
  horas_diseno numeric(8,2) not null default 0,
  horas_maquinado numeric(8,2) not null default 0,
  costo_hora numeric(10,2) not null default 0,
  apoyo_cliente text[] not null default '{}',
  notas_apoyo text,
  estado text not null default 'borrador' check (estado in ('borrador','enviada','aceptada','rechazada')),
  fecha date not null default current_date,
  subtotal numeric(12,2) not null default 0,
  iva numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  creado_por bigint references usuarios(id) on delete set null,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create trigger trg_cotizaciones_mascara
  before insert on cotizaciones
  for each row execute function set_mascara('COT', 'true');
create trigger trg_cotizaciones_actualizado
  before update on cotizaciones
  for each row execute function set_actualizado_en();

create table cotizacion_materiales (
  id bigint generated always as identity primary key,
  cotizacion_id bigint not null references cotizaciones(id) on delete cascade,
  material_id bigint references materiales(id) on delete set null,
  descripcion text,
  cantidad numeric(12,3) not null,
  unidad text not null check (unidad in ('m','kg','pz')),
  costo_unitario numeric(12,2) not null default 0,
  check (material_id is not null or descripcion is not null)
);
