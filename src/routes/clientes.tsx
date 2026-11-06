import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/clientes")({
  head: () => ({
    meta: [
      { title: "Clientes y Contactos · CRM del Taller" },
      { name: "description", content: "Wireframe del catálogo de clientes, contactos y oportunidades." },
      { property: "og:title", content: "Clientes y Contactos · CRM del Taller" },
      { property: "og:description", content: "Catálogo de empresas, contactos y oportunidades de negocio." },
    ],
  }),
});
