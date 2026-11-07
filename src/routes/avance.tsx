import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/avance")({
  validateSearch: (search: Record<string, unknown>): { ot: string } => ({
    ot: typeof search["ot"] === "string" ? search["ot"] : "",
  }),
  head: () => ({
    meta: [
      { title: "Avance de la OT · Sistema de Gestión del Taller" },
      {
        name: "description",
        content:
          "Avance de una orden de trabajo proceso por proceso y día por día, con las piezas capturadas por los operadores.",
      },
      { property: "og:title", content: "Avance de la OT · Sistema de Gestión del Taller" },
      {
        property: "og:description",
        content: "Ruta de fabricación, captura diaria por proceso y avance total de la orden.",
      },
    ],
  }),
});
