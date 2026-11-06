import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/operador")({
  head: () => ({
    meta: [
      { title: "Mi dashboard · Operador" },
      {
        name: "description",
        content: "Vista del operador: mi OT de hoy, tareas, piezas registradas, mi asistencia y avisos.",
      },
      { property: "og:title", content: "Mi dashboard · Operador" },
      { property: "og:description", content: "Mi OT, mis tareas y mi asistencia del día." },
    ],
  }),
});
