import { createFileRoute } from "@tanstack/react-router";
import { Box, Btn, Field, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";

export const Route = createFileRoute("/inventario")({
  head: () => ({
    meta: [
      { title: "Inventario y Materiales · Taller" },
      { name: "description", content: "Wireframe del catálogo de materiales con alertas de stock mínimo." },
      { property: "og:title", content: "Inventario y Materiales · Taller" },
      { property: "og:description", content: "Catálogo de stock y alertas de stock mínimo." },
    ],
  }),
  component: Inventario,
});

const items: [string, string, number, number, string][] = [
  ["Acero 4140 Ø2\"", "Aceros", 12, 10, "m"],
  ["Acero 1018 placa 1/2\"", "Aceros", 3, 5, "pz"],
  ["Aluminio 6061 barra", "Aluminios", 20, 8, "m"],
  ["Turcite B lámina", "Plásticos ing.", 1, 2, "pz"],
  ["Nylamid Ø3\"", "Plásticos ing.", 6, 4, "m"],
  ["Tornillo Allen M8x25", "Tornillería", 40, 100, "pz"],
  ["Inserto CBN", "Insertos corte", 8, 5, "pz"],
  ["Inserto PCD", "Insertos corte", 2, 4, "pz"],
];

function Inventario() {
  const alta = useToggle();
  const bajos = items.filter((i) => i[2] < i[3]);
  return (
    <Shell title="Inventario y Materiales" actions={<Btn primary onClick={alta.toggle}>+ Nuevo material</Btn>}>
      <Box title={`⚠ Alertas de stock mínimo (${bajos.length})`}>
        <div className="grid gap-2 md:grid-cols-4">
          {bajos.map((b) => (
            <div key={b[0]} className="wf-box wf-alert p-2 text-xs">
              <div className="font-bold">{b[0]}</div>
              <div>Stock {b[2]} / mín {b[3]} {b[4]}</div>
            </div>
          ))}
        </div>
      </Box>
      <Box>
        <div className="mb-4 flex flex-wrap gap-2">
          <input className="wf-input flex-1" placeholder="🔍 Buscar material..." />
          {["Todos", "Aceros", "Aluminios", "Plásticos ing.", "Tornillería", "Insertos corte"].map((c, i) => <Btn key={c} primary={i === 0}>{c}</Btn>)}
        </div>
        <Table
          cols={["Material", "Categoría", "Stock", "Mínimo", "Unidad", "Estado"]}
          rows={items.map(([n, c, s, m, u]) => [n, c, s, m, u, <Tag>{s < m ? "BAJO" : "OK"}</Tag>])}
        />
      </Box>
      <FormPanel title="Alta de material" open={alta.open} onClose={alta.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Nombre" />
          <Field label="Categoría" options={["Aceros", "Aluminios", "Plásticos ing.", "Tornillería", "Insertos corte"]} />
          <Field label="Stock actual" type="number" />
          <Field label="Stock mínimo" type="number" />
          <Field label="Unidad" options={["m", "kg", "pz"]} />
          <Field label="Proveedor" />
        </div>
      </FormPanel>
    </Shell>
  );
}
