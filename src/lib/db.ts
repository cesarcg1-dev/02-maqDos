/**
 * Acceso a la base de datos vía el SDK de InsForge (PostgREST).
 * El SDK gestiona el token de sesión y su refresh automáticamente.
 */

import { insforge } from "@/lib/insforge";

export async function dbSelect<T = unknown>(tabla: string, query = ""): Promise<T[]> {
  // query estilo "select=*&order=razon_social.asc" se traduce a builder.
  // Soporte mínimo: solo se usa en use-clientes; el resto usa el builder directo.
  let q = insforge.database.from(tabla).select("*");
  // Parseo simple de filtros/order del string legacy
  const params = new URLSearchParams(query);
  const order = params.get("order");
  if (order) {
    const parts = order.split(".");
    const col = parts[0];
    const dir = parts[1];
    if (col) q = q.order(col, { ascending: dir !== "desc" });
  }
  const { data, error } = await q;
  if (error) throw new Error(`select ${tabla}: ${error.message}`);
  return (data ?? []) as T[];
}

export async function dbInsert<T = unknown>(tabla: string, body: unknown): Promise<T[]> {
  const { data, error } = await insforge.database.from(tabla).insert(body).select();
  if (error) throw new Error(`insert ${tabla}: ${error.message}`);
  return (data ?? []) as T[];
}

export async function dbUpdate<T = unknown>(tabla: string, filtro: string, body: unknown): Promise<T[]> {
  // filtro estilo "id=eq.5"
  const m = filtro.match(/^(\w+)=eq\.(.+)$/);
  let q = insforge.database.from(tabla).update(body);
  if (m && m[1] && m[2]) q = q.eq(m[1], m[2]);
  const { data, error } = await q.select();
  if (error) throw new Error(`update ${tabla}: ${error.message}`);
  return (data ?? []) as T[];
}
