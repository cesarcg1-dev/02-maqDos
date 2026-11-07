-- 0009_soporte.sql
create table archivos (
  id bigint generated always as identity primary key,
  entidad text not null check (entidad in ('orden','cotizacion','maquina','cliente')),
  entidad_id bigint not null,
  nombre text not null,
  ruta text not null,
  mime text not null check (mime in ('application/pdf','image/vnd.dwg','application/dxf','model/step','application/step')),
  tamano_bytes bigint not null check (tamano_bytes > 0 and tamano_bytes <= 1048576),
  subido_por bigint references usuarios(id) on delete set null,
  creado_en timestamptz not null default now()
);
create index idx_archivos_entidad on archivos (entidad, entidad_id);

-- Límite: máximo 2 archivos por OT.
create or replace function check_limite_archivos_orden()
returns trigger
language plpgsql
as $$
declare
  v_count integer;
begin
  if new.entidad = 'orden' then
    select count(*) into v_count
      from archivos
     where entidad = 'orden' and entidad_id = new.entidad_id;
    if v_count >= 2 then
      raise exception 'Una OT no puede tener más de 2 archivos adjuntos';
    end if;
  end if;
  return new;
end;
$$;
create trigger trg_archivos_limite_orden
  before insert on archivos
  for each row execute function check_limite_archivos_orden();
