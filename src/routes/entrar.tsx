import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/entrar")({
  head: () => ({
    meta: [
      { title: "Entrar · Sistema de Gestión del Taller" },
      {
        name: "description",
        content: "Selección de usuario de demostración: dueño, operador, gerente de producción, almacén y personal.",
      },
      { property: "og:title", content: "Entrar · Sistema de Gestión del Taller" },
      { property: "og:description", content: "Elige tu usuario para ver tu dashboard." },
    ],
  }),
});
