/**
 * Autenticación real contra InsForge.
 *
 * Usa los endpoints REST del backend (sin SDK, para mantener la app ligera).
 * La sesión (token + rol) se guarda en localStorage; el rol se sincroniza
 * con `src/lib/session.ts` para que las pantallas sigan funcionando.
 */

const ENV = import.meta.env as Record<string, string | undefined>;
const BASE_URL = ENV["VITE_INSFORGE_URL"] ?? "https://8m64ptyg.us-east.insforge.app";
const ANON_KEY =
  ENV["VITE_INSFORGE_ANON_KEY"] ?? "anon_d0493038ab2f8646862c2e841c19d49864f9de3e375b166aded9ac9e783fcae7";

const CLAVE_TOKEN = "taller.token";
const CLAVE_USUARIO = "taller.usuario";

export type UsuarioAuth = {
  id: string; // auth.users.id
  email: string;
  rol: string; // dueno | gerente | operador | almacen | rh
  empleado_id: number | null;
  nombre: string;
};

function guardarToken(token: string | null) {
  if (token) localStorage.setItem(CLAVE_TOKEN, token);
  else localStorage.removeItem(CLAVE_TOKEN);
}

export function tokenActual(): string | null {
  return typeof window === "undefined" ? null : localStorage.getItem(CLAVE_TOKEN);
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

async function fetchPublicUsuario(authId: string, token: string): Promise<UsuarioAuth | null> {
  const url = `${BASE_URL}/api/database/records/usuarios?auth_id=eq.${authId}&select=*`;
  const res = await fetch(url, {
    headers: {
      apikey: ANON_KEY,
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as Array<Record<string, unknown>>;
  const u = data?.[0];
  if (!u) return null;
  return {
    id: String(u["auth_id"]),
    email: String(u["email"]),
    rol: String(u["rol"]),
    empleado_id: u["empleado_id"] == null ? null : Number(u["empleado_id"]),
    nombre: String(u["nombre"]),
  };
}

export async function iniciarSesion(
  email: string,
  password: string,
): Promise<{ ok: true; usuario: UsuarioAuth } | { ok: false; error: string }> {
  try {
    const res = await fetch(`${BASE_URL}/api/auth/sessions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      return { ok: false, error: "Correo o contraseña incorrectos." };
    }
    const data = (await res.json()) as { accessToken?: string; user?: { id: string; email: string } };
    if (!data.accessToken || !data.user) {
      return { ok: false, error: "Respuesta inválida del servidor." };
    }
    guardarToken(data.accessToken);
    const usuario = await fetchPublicUsuario(data.user.id, data.accessToken);
    if (!usuario) {
      guardarToken(null);
      return { ok: false, error: "Tu cuenta no tiene un rol asignado en el taller." };
    }
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
    return { ok: true, usuario };
  } catch {
    return { ok: false, error: "No se pudo conectar con el servidor." };
  }
}

export function cerrarSesion() {
  guardarToken(null);
  if (typeof window !== "undefined") localStorage.removeItem(CLAVE_USUARIO);
}
