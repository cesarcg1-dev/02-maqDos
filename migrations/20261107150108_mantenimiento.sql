-- 0008_mantenimiento.sql
create table mantenimiento_eventos (
  id bigint generated always as identity primary key,
  maquina_id bigint not null references maquinas(id) on delete restrict,
  tipo text not null check (tipo in ('solicitud','cotizacion','trabajo')),
  fecha date not null,
  detalle text not null,
  horas numeric(6,2),
  costo numeric(12,2),
  proveedor_id bigint references proveedores(id) on delete set null,
  estado text,
  creado_por bigint references usuarios(id) on delete set null,
  creado_en timestamptz not null default now()
);

create table mantenimiento_planes (
  id bigint generated always as identity primary key,
  maquina_id bigint not null references maquinas(id) on delete restrict,
  tarea text not null,
  frecuencia text not null check (frecuencia in ('unica','semanal','mensual','trimestral','semestral','anual','cada_horas')),
  cada_horas integer,
  proxima_fecha date not null,
  responsable_tipo text not null check (responsable_tipo in ('interno','externo','proveedor')),
  responsable_proveedor_id bigint references proveedores(id) on delete set null,
  estado text not null default 'pendiente' check (estado in ('pendiente','en_proceso','completado','vencida'))
);
create index idx_mantenimiento_planes_fecha on mantenimiento_planes (proxima_fecha);
