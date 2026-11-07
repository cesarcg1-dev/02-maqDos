/**
 * Cliente ligero para la REST de InsForge (PostgREST).
 * Usa el token de `auth.ts`. Sin SDK, para mantener la app ligera.
 */

import { tokenActual } from "@/lib/auth";

const ENV = import.meta.env as Record<string, string | undefined>;
const BASE_URL = ENV["VITE_INSFORGE_URL"] ?? "https://8m64ptyg.us-east.insforge.app";
const ANON_KEY =
  ENV["VITE_INSFORGE_ANON_KEY"] ?? "anon_d0493038ab2f8646862c2e841c19d49864f9de3e375b166aded9ac9e783fcae7";

function headers(extra?: Record<string, string>): Record<string, string> {
  const h: Record<string, string> = {
    apikey: ANON_KEY,
    "Content-Type": "application/json",
  };
  const t = tokenActual();
  if (t) h["Authorization"] = `Bearer ${t}`;
  if (extra) Object.assign(h, extra);
  return h;
}

export async function dbSelect<T = unknown>(tabla: string, query = ""): Promise<T[]> {
  const url = `${BASE_URL}/api/database/records/${tabla}${query ? "?" + query : ""}`;
  const res = await fetch(url, { headers: headers() });
  if (!res.ok) throw new Error(`select ${tabla}: ${res.status}`);
  return (await res.json()) as T[];
}

export async function dbInsert<T = unknown>(tabla: string, body: unknown): Promise<T[]> {
  const res = await fetch(`${BASE_URL}/api/database/records/${tabla}`, {
    method: "POST",
    headers: headers({ Prefer: "return=representation" }),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`insert ${tabla}: ${res.status} ${await res.text()}`);
  return (await res.json()) as T[];
}

export async function dbUpdate<T = unknown>(tabla: string, filtro: string, body: unknown): Promise<T[]> {
  const res = await fetch(`${BASE_URL}/api/database/records/${tabla}?${filtro}`, {
    method: "PATCH",
    headers: headers({ Prefer: "return=representation" }),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`update ${tabla}: ${res.status} ${await res.text()}`);
  return (await res.json()) as T[];
}
