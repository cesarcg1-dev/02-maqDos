-- 0010_reglas.sql

-- Trigger de stock: movimientos_inventario -> materiales.stock_actual
create or replace function actualizar_stock()
returns trigger
language plpgsql
as $$
begin
  if new.tipo = 'entrada' then
    update materiales set stock_actual = stock_actual + new.cantidad, actualizado_en = now()
      where id = new.material_id;
  elsif new.tipo = 'salida' then
    update materiales set stock_actual = stock_actual - new.cantidad, actualizado_en = now()
      where id = new.material_id;
  elsif new.tipo = 'ajuste' then
    update materiales set stock_actual = new.cantidad, actualizado_en = now()
      where id = new.material_id;
  end if;
  return new;
end;
$$;
create trigger trg_movimientos_stock
  after insert on movimientos_inventario
  for each row execute function actualizar_stock();

-- Función para recalcular el estado de una OT.
create or replace function recalcular_estado_orden(p_orden_id bigint)
returns void
language plpgsql
as $$
declare
  v_avance numeric;
  v_tiene_inspeccion_aprobada boolean;
  v_tiene_capturas boolean;
  v_estado_actual text;
begin
  select estado into v_estado_actual from ordenes where id = p_orden_id;
  if v_estado_actual = 'cancelada' then
    return; -- no se toca una OT cancelada
  end if;

  select coalesce(avance_pct, 0) into v_avance
    from v_avance_orden where orden_id = p_orden_id;

  select exists (
    select 1 from calidad_inspecciones
     where orden_id = p_orden_id and resultado = 'aprobada'
  ) into v_tiene_inspeccion_aprobada;

  select exists (
    select 1 from capturas where orden_id = p_orden_id and estado = 'vigente'
  ) into v_tiene_capturas;

  if v_tiene_inspeccion_aprobada then
    update ordenes set estado = 'terminado', actualizado_en = now() where id = p_orden_id;
  elsif v_avance >= 100 then
    update ordenes set estado = 'calidad', actualizado_en = now() where id = p_orden_id;
  elsif v_avance > 0 then
    update ordenes set estado = 'en_proceso', actualizado_en = now() where id = p_orden_id;
  elsif not v_tiene_capturas then
    update ordenes set estado = 'pendiente', actualizado_en = now() where id = p_orden_id;
  end if;
end;
$$;

-- Trigger: recalcula estado tras captura.
create or replace function trg_capturas_estado()
returns trigger
language plpgsql
as $$
begin
  perform recalcular_estado_orden(coalesce(new.orden_id, old.orden_id));
  return coalesce(new, old);
end;
$$;
create trigger trg_capturas_recalc
  after insert or update or delete on capturas
  for each row execute function trg_capturas_estado();

-- Trigger: recalcula estado tras inspección.
create or replace function trg_calidad_estado()
returns trigger
language plpgsql
as $$
begin
  perform recalcular_estado_orden(coalesce(new.orden_id, old.orden_id));
  return coalesce(new, old);
end;
$$;
create trigger trg_calidad_recalc
  after insert or update or delete on calidad_inspecciones
  for each row execute function trg_calidad_estado();

-- Vista de avance.
create or replace view v_avance_orden as
with por_operacion as (
  select oo.orden_id,
         oo.id as operacion_id,
         coalesce(sum(c.buenas), 0) as buenas
  from orden_operaciones oo
  left join capturas c
         on c.operacion_id = oo.id
        and c.estado = 'vigente'
  group by oo.orden_id, oo.id
)
select
  o.id as orden_id,
  o.mascara,
  o.cantidad_piezas,
  coalesce(min(p.buenas), 0) as piezas_terminadas,
  case when o.cantidad_piezas > 0
       then round(coalesce(min(p.buenas), 0)::numeric / o.cantidad_piezas * 100)
       else 0 end as avance_pct
from ordenes o
left join por_operacion p on p.orden_id = o.id
group by o.id, o.mascara, o.cantidad_piezas;

-- Vista de stock crítico.
create or replace view v_stock_critico as
select id, mascara, nombre, stock_actual, stock_minimo, unidad
from materiales
where activo = true and stock_actual < stock_minimo;

-- Vista de entregas de la semana.
create or replace view v_entregas_semana as
select o.id, o.mascara, o.pieza, o.fecha_entrega, o.estado,
       c.razon_social as cliente
from ordenes o
join clientes c on c.id = o.cliente_id
where o.fecha_entrega between current_date and current_date + interval '7 days'
  and o.estado <> 'cancelada';
