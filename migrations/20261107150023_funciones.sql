-- 0001_funciones.sql
-- Funciones y triggers reutilizables: máscaras y auditoría.

-- Genera la máscara visible a partir del id numérico.
create or replace function generar_mascara(p_prefijo text, p_id bigint, p_con_anio boolean)
returns text
language sql
stable
as $$
  select case
    when p_con_anio
      then p_prefijo || '-' || to_char(current_date, 'YY') || '-' || lpad(p_id::text, 3, '0')
    else p_prefijo || '-' || lpad(p_id::text, 4, '0')
  end
$$;

-- Trigger genérico: asigna la máscara en before insert.
-- Uso: create trigger ... before insert on <tabla>
--   for each row execute function set_mascara('PREF', 'true'/'false');
create or replace function set_mascara()
returns trigger
language plpgsql
as $$
begin
  if new.mascara is null then
    new.mascara := generar_mascara(TG_ARGV[0], new.id, TG_ARGV[1]::boolean);
  end if;
  return new;
end;
$$;

-- Trigger genérico: actualiza actualizado_en en before update.
create or replace function set_actualizado_en()
returns trigger
language plpgsql
as $$
begin
  new.actualizado_en := now();
  return new;
end;
$$;
