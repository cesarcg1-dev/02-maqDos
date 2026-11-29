import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/landing")({
  head: () => ({
    meta: [
      { title: "MaqDosMex · Sistema de gestión para talleres de maquinado" },
      {
        name: "description",
        content:
          "Clientes, cotizaciones, órdenes de trabajo, producción e inventario en un solo sistema para el taller.",
      },
      {
        property: "og:title",
        content: "MaqDosMex · Sistema de gestión para talleres de maquinado",
      },
      {
        property: "og:description",
        content: "Del requerimiento del cliente al avance real de cada orden de trabajo.",
      },
    ],
  }),
});
