import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/produccion")({
  head: () => ({
    meta: [
      { title: "Producción · Dashboard del Taller" },
      {
        name: "description",
        content:
          "Wireframe del tablero de producción: KPIs del día, avance por OT, estado de máquinas, eficiencia por técnico, cola de trabajo y alertas.",
      },
      { property: "og:title", content: "Producción · Dashboard del Taller" },
      {
        property: "og:description",
        content: "KPIs del día, avance por OT, máquinas ahora y alertas de producción.",
      },
    ],
  }),
});
