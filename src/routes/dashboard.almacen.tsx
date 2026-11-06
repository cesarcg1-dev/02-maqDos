import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/almacen")({
  head: () => ({
    meta: [
      { title: "Mi dashboard · Almacén" },
      {
        name: "description",
        content: "Vista del almacén: stock crítico, solicitudes de material por OT, movimientos del día y órdenes de compra.",
      },
      { property: "og:title", content: "Mi dashboard · Almacén" },
      { property: "og:description", content: "Stock crítico, solicitudes de material y movimientos del almacén." },
    ],
  }),
});
