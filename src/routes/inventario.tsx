import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/inventario")({
  head: () => ({
    meta: [
      { title: "Inventario y Materiales · Taller" },
      { name: "description", content: "Wireframe del catálogo de materiales con alertas de stock mínimo." },
      { property: "og:title", content: "Inventario y Materiales · Taller" },
      { property: "og:description", content: "Catálogo de stock y alertas de stock mínimo." },
    ],
  }),
});
