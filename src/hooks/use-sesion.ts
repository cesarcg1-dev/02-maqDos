import { useEffect, useState } from "react";

import { insforge } from "@/lib/insforge";
import { leerSesion, usuarioDe, type Rol } from "@/lib/session";

/**
 * Lee la sesión simulada de localStorage en el cliente.
 * `listo` evita renderizar el layout antes de saber si hay usuario.
 */
export function useSesion() {
  const [rol, setRol] = useState<Rol | null>(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    // Refresca la sesión del SDK (cookie httpOnly) al arrancar.
    insforge.auth.getCurrentUser().catch(() => {});

    const sincronizar = () => {
      setRol(leerSesion());
      setListo(true);
    };

    sincronizar();
    window.addEventListener("taller:sesion", sincronizar);
    window.addEventListener("storage", sincronizar);

    return () => {
      window.removeEventListener("taller:sesion", sincronizar);
      window.removeEventListener("storage", sincronizar);
    };
  }, []);

  return { rol, listo, usuario: usuarioDe(rol) };
}
