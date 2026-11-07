import { useCallback, useEffect, useState } from "react";

import {
  borrarCaptura,
  guardarCaptura,
  leerCapturas,
  reiniciarAvance,
  type Captura,
} from "@/lib/avance";

/**
 * Capturas de avance guardadas en el navegador.
 * `listo` evita mostrar tablas vacías antes de leer localStorage.
 */
export function useAvance() {
  const [capturas, setCapturas] = useState<Captura[]>([]);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const sincronizar = () => {
      setCapturas(leerCapturas());
      setListo(true);
    };

    sincronizar();
    window.addEventListener("taller:avance", sincronizar);
    window.addEventListener("storage", sincronizar);

    return () => {
      window.removeEventListener("taller:avance", sincronizar);
      window.removeEventListener("storage", sincronizar);
    };
  }, []);

  const agregar = useCallback((datos: Omit<Captura, "id" | "hora">) => guardarCaptura(datos), []);
  const borrar = useCallback((id: string) => borrarCaptura(id), []);
  const reiniciar = useCallback(() => reiniciarAvance(), []);

  return { capturas, listo, agregar, borrar, reiniciar };
}
