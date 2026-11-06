import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · Centro de Control del Taller" },
      { name: "description", content: "Wireframe del centro de control: KPIs, alertas de máquinas y accesos rápidos." },
      { property: "og:title", content: "Dashboard · Centro de Control del Taller" },
      { property: "og:description", content: "KPIs, alertas de máquinas y accesos rápidos del taller." },
    ],
  }),
});
