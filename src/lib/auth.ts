/**
 * Autenticación real contra InsForge, usando el SDK oficial.
 * El SDK gestiona el refresh del token vía cookie httpOnly en el navegador,
 * así que las sesiones no caducan mientras el usuario esté activo.
 */

import { insforge } from "@/lib/insforge";

const CLAVE_USUARIO = "taller.usuario";

export type UsuarioAuth = {
  id: string;
  email: string;
  rol: string;
  empleado_id: number | null;
  nombre: string;
};

export function tokenActual(): string | null {
  // El SDK gestiona el token internamente; no se expone al código de la app.
  return null;
}

export function usuarioActual(): UsuarioAuth | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(CLAVE_USUARIO);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UsuarioAuth;
  } catch {
    return null;
  }
}

export async function iniciarSesion(
  email: string,
  password: string,
): Promise<{ ok: true; usuario: UsuarioAuth } | { ok: false; error: string }> {
  try {
    const { data, error } = await insforge.auth.signInWithPassword({ email, password });
    if (error || !data?.user) {
      return { ok: false, error: "Correo o contraseña incorrectos." };
    }
    const authId = data.user.id;

    const { data: rows, error: dbError } = await insforge.database
      .from("usuarios")
      .select("*")
      .eq("auth_id", authId);

    if (dbError || !rows || rows.length === 0) {
      await insforge.auth.signOut();
      return { ok: false, error: "Tu cuenta no tiene un rol asignado en el taller." };
    }
    const u = rows[0] as Record<string, unknown>;
    const usuario: UsuarioAuth = {
      id: String(u["auth_id"]),
      email: String(u["email"]),
      rol: String(u["rol"]),
      empleado_id: u["empleado_id"] == null ? null : Number(u["empleado_id"]),
      nombre: String(u["nombre"]),
    };
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
    return { ok: true, usuario };
  } catch {
    return { ok: false, error: "No se pudo conectar con el servidor." };
  }
}

export async function cerrarSesion() {
  try {
    await insforge.auth.signOut();
  } catch {
    /* noop */
  }
  if (typeof window !== "undefined") localStorage.removeItem(CLAVE_USUARIO);
}
