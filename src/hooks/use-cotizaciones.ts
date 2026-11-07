import { useCallback, useEffect, useState } from "react";

import { insforge } from "@/lib/insforge";

export type Cotizacion = {
  id: number;
  mascara: string;
  cliente_id: number;
  cliente_nombre: string;
  descripcion: string;
  cantidad: number;
  horas_diseno: number;
  horas_maquinado: number;
  costo_hora: number;
  apoyo_cliente: string[];
  notas_apoyo: string | null;
  estado: string;
  fecha: string;
  subtotal: number;
  iva: number;
  total: number;
};

export type ClienteOption = { id: number; razon_social: string };

export function useCotizaciones() {
  const [data, setData] = useState<Cotizacion[]>([]);
  const [clientes, setClientes] = useState<ClienteOption[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      await insforge.auth.getCurrentUser();
      const { data: cots, error: e1 } = await insforge.database
        .from("cotizaciones")
        .select("*")
        .order("fecha", { ascending: false });
      if (e1) throw new Error(e1.message);
      const { data: cls, error: e2 } = await insforge.database.from("clientes").select("id, razon_social");
      if (e2) throw new Error(e2.message);
      const porId = new Map((cls ?? []).map((c: ClienteOption) => [c.id, c.razon_social]));
      setClientes((cls ?? []) as ClienteOption[]);
      setData(
        (cots ?? []).map((c: Record<string, unknown>) => ({
          id: Number(c["id"]),
          mascara: String(c["mascara"]),
          cliente_id: Number(c["cliente_id"]),
          cliente_nombre: porId.get(Number(c["cliente_id"])) ?? "—",
          descripcion: String(c["descripcion"]),
          cantidad: Number(c["cantidad"]),
          horas_diseno: Number(c["horas_diseno"]),
          horas_maquinado: Number(c["horas_maquinado"]),
          costo_hora: Number(c["costo_hora"]),
          apoyo_cliente: (c["apoyo_cliente"] as string[]) ?? [],
          notas_apoyo: (c["notas_apoyo"] as string | null) ?? null,
          estado: String(c["estado"]),
          fecha: String(c["fecha"]),
          subtotal: Number(c["subtotal"]),
          iva: Number(c["iva"]),
          total: Number(c["total"]),
        })),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al cargar cotizaciones");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { data, clientes, cargando, error, recargar: cargar };
}
