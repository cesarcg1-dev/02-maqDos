import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ordenes")({
  head: () => ({
    meta: [
      { title: "Órdenes de Trabajo · Producción del Taller" },
      { name: "description", content: "Wireframe del tablero Kanban de OT, alta de órdenes y registro de tiempos." },
      { property: "og:title", content: "Órdenes de Trabajo · Producción del Taller" },
      { property: "og:description", content: "Tablero de OT, alta de órdenes y registro de tiempos y material." },
    ],
  }),
});
