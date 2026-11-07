import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/captura")({
  head: () => ({
    meta: [
      { title: "Capturar piezas · Sistema de Gestión del Taller" },
      {
        name: "description",
        content:
          "Captura diaria del operador: piezas buenas y rechazadas por proceso de la orden de trabajo.",
      },
      { property: "og:title", content: "Capturar piezas · Sistema de Gestión del Taller" },
      {
        property: "og:description",
        content: "Registra las piezas que produces cada día y alimenta el avance de la orden.",
      },
    ],
  }),
});
