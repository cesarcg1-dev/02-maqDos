import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cotizaciones")({
  head: () => ({
    meta: [
      { title: "Cotizaciones · CRM del Taller" },
      { name: "description", content: "Wireframe del panel de cotizaciones y formulario de alta." },
      { property: "og:title", content: "Cotizaciones · CRM del Taller" },
      { property: "og:description", content: "Panel de cotizaciones: borrador, enviada, aceptada y rechazada." },
    ],
  }),
});
