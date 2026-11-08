import { useCallback, useEffect, useState } from "react";

import { insforge } from "@/lib/insforge";

export type OperacionOt = {
  id: number;
  orden_id: number;
  proceso: string;
  secuencia: number;
  maquina_id: number | null;
  empleado_id: number | null;
  empleado_nombre: string | null;
  maquina_nombre: string | null;
};

export type CapturaOt = {
  id: number;
  orden_id: number;
  operacion_id: number;
  empleado_id: number;
  empleado_nombre: string | null;
  fecha: string;
  hora: string | null;
  buenas: number;
  rechazadas: number;
  horas: number;
  nota: string | null;
  estado: string;
};

export type OrdenOt = {
  id: number;
  mascara: string;
  cliente_id: number;
  cliente_nombre: string;
  pieza: string;
  cantidad_piezas: number;
  fecha_inicio: string | null;
  fecha_entrega: string;
  estado: string;
  avance: number;
  piezas_terminadas: number;
};

export function useAvanceOt(otMask: string | undefined) {
  const [orden, setOrden] = useState<OrdenOt | null>(null);
  const [operaciones, setOperaciones] = useState<OperacionOt[]>([]);
  const [capturas, setCapturas] = useState<CapturaOt[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    if (!otMask) { setCargando(false); return; }
    setCargando(true);
    setError(null);
    try {
      await insforge.auth.getCurrentUser();
      // Resolve OT by mask
      const { data: ords, error: e1 } = await insforge.database
        .from("ordenes")
        .select("*")
        .eq("mascara", otMask);
      if (e1) throw new Error(e1.message);
      const o = (ords ?? [])[0] as Record<string, unknown> | undefined;
      if (!o) { setError("OT no encontrada."); setCargando(false); return; }
      const ordenId = Number(o["id"]);

      // cliente
      const { data: cls } = await insforge.database.from("clientes").select("id, razon_social").eq("id", Number(o["cliente_id"]));
      const clienteNombre = (cls ?? [])[0]?.razon_social ?? "—";

      // avance
      const { data: avs } = await insforge.database.from("v_avance_orden").select("*").eq("orden_id", ordenId);
      const av = (avs ?? [])[0] as { avance_pct?: number; piezas_terminadas?: number } | undefined;

      // operaciones
      const { data: ops, error: e2 } = await insforge.database
        .from("orden_operaciones")
        .select("*")
        .eq("orden_id", ordenId)
        .order("secuencia", { ascending: true });
      if (e2) throw new Error(e2.message);

      // empleados y maquinas para nombres
      const { data: emps } = await insforge.database.from("empleados").select("id, nombre");
      const { data: maqs } = await insforge.database.from("maquinas").select("id, nombre");
      const empMap = new Map((emps ?? []).map((e: { id: number; nombre: string }) => [e.id, e.nombre]));
      const maqMap = new Map((maqs ?? []).map((m: { id: number; nombre: string }) => [m.id, m.nombre]));

      const operaciones: OperacionOt[] = (ops ?? []).map((op: Record<string, unknown>) => ({
        id: Number(op["id"]),
        orden_id: Number(op["orden_id"]),
        proceso: String(op["proceso"]),
        secuencia: Number(op["secuencia"]),
        maquina_id: op["maquina_id"] == null ? null : Number(op["maquina_id"]),
        empleado_id: op["empleado_id"] == null ? null : Number(op["empleado_id"]),
        empleado_nombre: op["empleado_id"] == null ? null : (empMap.get(Number(op["empleado_id"])) ?? null),
        maquina_nombre: op["maquina_id"] == null ? null : (maqMap.get(Number(op["maquina_id"])) ?? null),
      }));

      // capturas
      const { data: caps, error: e3 } = await insforge.database
        .from("capturas")
        .select("*")
        .eq("orden_id", ordenId)
        .order("fecha", { ascending: true });
      if (e3) throw new Error(e3.message);

      const capturas: CapturaOt[] = (caps ?? []).map((c: Record<string, unknown>) => ({
        id: Number(c["id"]),
        orden_id: Number(c["orden_id"]),
        operacion_id: Number(c["operacion_id"]),
        empleado_id: Number(c["empleado_id"]),
        empleado_nombre: empMap.get(Number(c["empleado_id"])) ?? null,
        fecha: String(c["fecha"]),
        hora: (c["hora"] as string | null) ?? null,
        buenas: Number(c["buenas"]),
        rechazadas: Number(c["rechazadas"]),
        horas: Number(c["horas"]),
        nota: (c["nota"] as string | null) ?? null,
        estado: String(c["estado"]),
      }));

      setOrden({
        id: ordenId,
        mascara: String(o["mascara"]),
        cliente_id: Number(o["cliente_id"]),
        cliente_nombre: clienteNombre,
        pieza: String(o["pieza"]),
        cantidad_piezas: Number(o["cantidad_piezas"]),
        fecha_inicio: (o["fecha_inicio"] as string | null) ?? null,
        fecha_entrega: String(o["fecha_entrega"]),
        estado: String(o["estado"]),
        avance: av?.avance_pct ?? 0,
        piezas_terminadas: av?.piezas_terminadas ?? 0,
      });
      setOperaciones(operaciones);
      setCapturas(capturas);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al cargar la OT");
    } finally {
      setCargando(false);
    }
  }, [otMask]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { orden, operaciones, capturas, cargando, error, recargar: cargar };
}

export async function guardarCapturaDB(datos: {
  orden_id: number;
  operacion_id: number;
  empleado_id: number;
  fecha: string;
  hora: string;
  buenas: number;
  rechazadas: number;
  horas: number;
  nota: string;
}) {
  await insforge.auth.getCurrentUser();
  const { error } = await insforge.database.from("capturas").insert({
    orden_id: datos.orden_id,
    operacion_id: datos.operacion_id,
    empleado_id: datos.empleado_id,
    fecha: datos.fecha,
    hora: datos.hora,
    buenas: datos.buenas,
    rechazadas: datos.rechazadas,
    horas: datos.horas,
    nota: datos.nota || null,
    estado: "vigente",
  });
  if (error) throw new Error(error.message);
}
