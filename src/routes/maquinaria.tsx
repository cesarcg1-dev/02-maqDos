import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/maquinaria")({
  head: () => ({
    meta: [
      { title: "Maquinaria y Activos · Taller" },
      {
        name: "description",
        content:
          "Wireframe del módulo de maquinaria: catálogo de equipos convencionales y CNC, hoja de vida por máquina y planes de mantenimiento preventivo.",
      },
      { property: "og:title", content: "Maquinaria y Activos · Taller" },
      {
        property: "og:description",
        content: "Catálogo de equipos, historial cronológico y mantenimiento preventivo del taller.",
      },
    ],
  }),
});
