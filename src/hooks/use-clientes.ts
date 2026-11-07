import { useCallback, useEffect, useState } from "react";

import { dbSelect } from "@/lib/db";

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
      const clientes = await dbSelect<Cliente>("clientes", "select=*&order=razon_social.asc");
      const contactos = await dbSelect<Contacto>("contactos", "select=*&principal=eq.true");
      const porCliente = new Map(contactos.map((c) => [c.cliente_id, c]));
      setData(clientes.map((c) => ({ ...c, contacto: porCliente.get(c.id) ?? null })));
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
