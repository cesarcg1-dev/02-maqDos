import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/gerente")({
  head: () => ({
    meta: [
      { title: "Mi dashboard · Gerencia de Producción" },
      {
        name: "description",
        content: "Vista del gerente de producción: entregas comprometidas, avance por OT, máquinas, carga del personal y alertas.",
      },
      { property: "og:title", content: "Mi dashboard · Gerencia de Producción" },
      { property: "og:description", content: "Avance de planta, entregas comprometidas y carga del personal." },
    ],
  }),
});
