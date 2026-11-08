import { useCallback, useEffect, useState } from "react";

import { insforge } from "@/lib/insforge";

export type Orden = {
  id: number;
  mascara: string;
  cliente_id: number;
  cliente_nombre: string;
  cotizacion_id: number | null;
  pieza: string;
  descripcion: string | null;
  cantidad_piezas: number;
  fecha_inicio: string | null;
  fecha_entrega: string;
  prioridad: string;
  estado: string;
  avance: number;
  piezas_terminadas: number;
};

export function useOrdenes() {
  const [data, setData] = useState<Orden[]>([]);
  const [clientes, setClientes] = useState<{ id: number; razon_social: string }[]>([]);
  const [cotizaciones, setCotizaciones] = useState<{ id: number; mascara: string; cliente_id: number; descripcion: string }[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      await insforge.auth.getCurrentUser();
      const { data: ords, error: e1 } = await insforge.database
        .from("ordenes")
        .select("*")
        .order("fecha_entrega", { ascending: true });
      if (e1) throw new Error(e1.message);
      const { data: cls, error: e2 } = await insforge.database.from("clientes").select("id, razon_social");
      if (e2) throw new Error(e2.message);
      const { data: cots, error: e3 } = await insforge.database.from("cotizaciones").select("id, mascara, cliente_id, descripcion");
      if (e3) throw new Error(e3.message);
      const { data: avs, error: e4 } = await insforge.database.from("v_avance_orden").select("*");
      if (e4) throw new Error(e4.message);

      const porCliente = new Map((cls ?? []).map((c: { id: number; razon_social: string }) => [c.id, c.razon_social]));
      const porAvance = new Map((avs ?? []).map((a: { orden_id: number; avance_pct: number; piezas_terminadas: number }) => [a.orden_id, a]));
      setClientes((cls ?? []) as { id: number; razon_social: string }[]);
      setCotizaciones((cots ?? []) as { id: number; mascara: string; cliente_id: number; descripcion: string }[]);

      setData(
        (ords ?? []).map((o: Record<string, unknown>) => {
          const av = porAvance.get(Number(o["id"]));
          return {
            id: Number(o["id"]),
            mascara: String(o["mascara"]),
            cliente_id: Number(o["cliente_id"]),
            cliente_nombre: porCliente.get(Number(o["cliente_id"])) ?? "—",
            cotizacion_id: o["cotizacion_id"] == null ? null : Number(o["cotizacion_id"]),
            pieza: String(o["pieza"]),
            descripcion: (o["descripcion"] as string | null) ?? null,
            cantidad_piezas: Number(o["cantidad_piezas"]),
            fecha_inicio: (o["fecha_inicio"] as string | null) ?? null,
            fecha_entrega: String(o["fecha_entrega"]),
            prioridad: String(o["prioridad"]),
            estado: String(o["estado"]),
            avance: av?.avance_pct ?? 0,
            piezas_terminadas: av?.piezas_terminadas ?? 0,
          };
        }),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al cargar órdenes");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { data, clientes, cotizaciones, cargando, error, recargar: cargar };
}
