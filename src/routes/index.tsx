import { createFileRoute, Link } from "@tanstack/react-router";
import { Box, Shell, Tag, Table } from "@/components/wf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · Centro de Control del Taller" },
      { name: "description", content: "Wireframe del centro de control: KPIs, alertas de máquinas y accesos rápidos." },
      { property: "og:title", content: "Dashboard · Centro de Control del Taller" },
      { property: "og:description", content: "KPIs, alertas de máquinas y accesos rápidos del taller." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <Shell title="Centro de Control">
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["OT activas", "24"],
          ["Cotizaciones pendientes", "9"],
          ["Entregas a tiempo", "18"],
          ["Entregas atrasadas", "3"],
        ].map(([l, v]) => (
          <Box key={l}>
            <div className="text-xs uppercase">{l}</div>
            <div className="mt-2 text-4xl font-bold">{v}</div>
            <div className="wf-placeholder mt-3 h-8 text-center text-[10px] leading-8">~ mini gráfica ~</div>
          </Box>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Box title="⚠ Alertas del día — Máquinas" className="md:col-span-2">
          <Table
            cols={["Máquina", "Estado", "Motivo", "Desde"]}
            rows={[
              ["CNC Haas VF-2", <Tag>PARADA</Tag>, "Falla en husillo", "08:30"],
              ["Torno Mazak QT", <Tag>MANTENIMIENTO</Tag>, "Preventivo programado", "07:00"],
              ["Fresadora Bridgeport", <Tag>PARADA</Tag>, "Sin operador", "10:15"],
            ]}
          />
        </Box>
        <Box title="Accesos rápidos">
          <div className="flex flex-col gap-2">
            <Link to="/cotizaciones" className="wf-btn wf-btn-primary text-center">+ Nueva cotización</Link>
            <Link to="/ordenes" className="wf-btn text-center">+ Nueva orden de trabajo</Link>
            <Link to="/clientes" className="wf-btn text-center">+ Nuevo cliente</Link>
            <Link to="/inventario" className="wf-btn text-center">+ Nuevo material</Link>
            <Link to="/ordenes" className="wf-btn text-center">⏱ Registrar tiempos</Link>
          </div>
        </Box>
      </div>

      <Box title="Estado de entregas (próximos 7 días)">
        <Table
          cols={["OT", "Cliente", "Pieza", "Entrega", "Estado"]}
          rows={[
            ["OT-1042", "Aceros del Norte", "Flecha Ø50", "07/11", <Tag>En proceso</Tag>],
            ["OT-1043", "Plásticos MX", "Guía Turcite B", "08/11", <Tag>Control calidad</Tag>],
            ["OT-1039", "Minera Sol", "Buje bronce", "05/11", <Tag>Atrasada</Tag>],
          ]}
        />
      </Box>
    </Shell>
  );
}
