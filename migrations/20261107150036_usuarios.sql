-- 0003_usuarios.sql
create table usuarios (
  id bigint generated always as identity primary key,
  mascara text unique not null,
  auth_id uuid unique not null references auth.users(id) on delete cascade,
  email text unique not null,
  nombre text not null,
  puesto text,
  rol text not null check (rol in ('dueno','gerente','operador','almacen','rh')),
  empleado_id bigint references empleados(id) on delete set null,
  activo boolean not null default true,
  creado_en timestamptz not null default now()
);
create trigger trg_usuarios_mascara
  before insert on usuarios
  for each row execute function set_mascara('USR', 'false');
