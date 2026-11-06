import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/personal")({
  head: () => ({
    meta: [
      { title: "Personal · Dashboard del Taller" },
      {
        name: "description",
        content:
          "Wireframe del módulo de personal: plantilla activa, asistencia del día, carga por técnico, certificaciones, vacaciones e incidencias.",
      },
      { property: "og:title", content: "Personal · Dashboard del Taller" },
      {
        property: "og:description",
        content: "Plantilla, asistencia, certificaciones y alertas de personal del taller.",
      },
    ],
  }),
});
