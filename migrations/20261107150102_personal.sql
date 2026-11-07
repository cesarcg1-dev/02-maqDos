-- 0007_personal.sql
create table checadas (
  id bigint generated always as identity primary key,
  empleado_id bigint not null references empleados(id) on delete restrict,
  fecha date not null,
  tipo text not null check (tipo in ('entrada','salida_comida','regreso_comida','salida')),
  hora time(0) not null,
  registrado_por bigint references usuarios(id) on delete set null,
  nota text,
  creado_en timestamptz not null default now(),
  unique (empleado_id, fecha, tipo)
);
create index idx_checadas_empleado_fecha on checadas (empleado_id, fecha);

create table incidencias (
  id bigint generated always as identity primary key,
  empleado_id bigint not null references empleados(id) on delete restrict,
  tipo text not null check (tipo in ('falta','retardo','permiso','vacaciones','incapacidad','accidente')),
  fecha_inicio date not null,
  fecha_fin date,
  dias numeric(4,1),
  requiere_comprobante boolean not null default false,
  autoriza_id bigint references usuarios(id) on delete set null,
  estado text not null default 'pendiente' check (estado in ('pendiente','aprobada','rechazada','registrada')),
  notas text,
  creado_en timestamptz not null default now()
);
create index idx_incidencias_empleado_fecha on incidencias (empleado_id, fecha_inicio desc);

create table certificaciones (
  id bigint generated always as identity primary key,
  nombre text not null,
  descripcion text,
  vigencia_meses integer
);

create table empleado_certificaciones (
  id bigint generated always as identity primary key,
  empleado_id bigint not null references empleados(id) on delete restrict,
  certificacion_id bigint not null references certificaciones(id) on delete restrict,
  fecha_obtencion date not null,
  fecha_vencimiento date not null,
  notas text,
  unique (empleado_id, certificacion_id)
);
