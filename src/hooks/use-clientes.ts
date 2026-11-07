import { useCallback, useEffect, useState } from "react";

import { insforge } from "@/lib/insforge";

export type Cliente = {
  id: number;
  mascara: string;
  razon_social: string;
  rfc: string | null;
  notas: string | null;
  activo: boolean;
};

export type Contacto = {
  id: number;
  cliente_id: number;
  nombre: string;
  puesto: string | null;
  telefono: string | null;
  email: string | null;
  principal: boolean;
};

export type ClienteConContacto = Cliente & { contacto: Contacto | null };

export function useClientes() {
  const [data, setData] = useState<ClienteConContacto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      // Refresca la sesión (cookie httpOnly) antes de consultar.
      await insforge.auth.getCurrentUser();
      const { data: clientes, error: e1 } = await insforge.database
        .from("clientes")
        .select("*")
        .order("razon_social", { ascending: true });
      if (e1) throw new Error(e1.message);
      const { data: contactos, error: e2 } = await insforge.database
        .from("contactos")
        .select("*")
        .eq("principal", true);
      if (e2) throw new Error(e2.message);
      const porCliente = new Map((contactos ?? []).map((c: Contacto) => [c.cliente_id, c]));
      setData((clientes ?? []).map((c: Cliente) => ({ ...c, contacto: porCliente.get(c.id) ?? null })));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al cargar clientes");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { data, cargando, error, recargar: cargar };
}
