/**
 * Usuarios de demostración y sesión local.
 * No hay backend todavía: el rol se guarda en localStorage y la pantalla
 * /entrar simula el inicio de sesión. La autenticación real llega en la fase
 * de backend (ver Docs/PLAN.md).
 */

export const USUARIOS = [
  {
    rol: "dueno",
    etiqueta: "Dueño",
    nombre: "César L.",
    puesto: "Dueño · Dirección",
    descripcion: "Centro de control general del taller",
    inicio: "/",
  },
  {
    rol: "operador",
    etiqueta: "Operador",
    nombre: "M. Ríos",
    puesto: "Técnico CNC · Turno A",
    descripcion: "Mi OT, mis tareas y mi asistencia",
    inicio: "/dashboard/operador",
  },
  {
    rol: "gerente",
    etiqueta: "Gerente de producción",
    nombre: "Ing. R. Salinas",
    puesto: "Gerencia de producción",
    descripcion: "Avance de planta, entregas y carga del personal",
    inicio: "/dashboard/gerente",
  },
  {
    rol: "almacen",
    etiqueta: "Almacén",
    nombre: "H. Pineda",
    puesto: "Almacenista",
    descripcion: "Stock, solicitudes de material y movimientos",
    inicio: "/dashboard/almacen",
  },
  {
    rol: "personal",
    etiqueta: "Personal (RH)",
    nombre: "S. Ortiz",
    puesto: "Administración · Recursos Humanos",
    descripcion: "Plantilla, asistencia y certificaciones",
    inicio: "/personal",
  },
] as const;

export type Usuario = (typeof USUARIOS)[number];
export type Rol = Usuario["rol"];

const CLAVE = "taller.sesion";

function esRol(valor: string | null): valor is Rol {
  return USUARIOS.some((u) => u.rol === valor);
}

export function leerSesion(): Rol | null {
  if (typeof window === "undefined") return null;
  const valor = window.localStorage.getItem(CLAVE);
  return esRol(valor) ? valor : null;
}

export function guardarSesion(rol: Rol) {
  window.localStorage.setItem(CLAVE, rol);
  window.dispatchEvent(new Event("taller:sesion"));
}

export function cerrarSesion() {
  window.localStorage.removeItem(CLAVE);
  window.dispatchEvent(new Event("taller:sesion"));
  // Limpia también la sesión real (token) si existe.
  try {
    // Import dinámico para no acoplar el módulo de demo con el de auth.
    import("@/lib/auth").then((m) => m.cerrarSesion()).catch(() => {});
  } catch {
    /* noop */
  }
}

export function usuarioDe(rol: Rol | null): Usuario | null {
  return USUARIOS.find((u) => u.rol === rol) ?? null;
}
