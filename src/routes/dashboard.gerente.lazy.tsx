import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { Box, Shell, Table, Tag } from "@/components/wf";

export const Route = createLazyFileRoute("/dashboard/gerente")({
  component: DashboardGerente,
});

const entregas = [
  { ot: "OT-1039", cliente: "Minera Sol", pieza: "Buje bronce", entrega: "05/11", avance: 40, estado: "🔴 ATRASADA" },
  { ot: "OT-1042", cliente: "Aceros del Norte", pieza: "Flecha Ø50", entrega: "07/11", avance: 65, estado: "🟡 En tiempo" },
  { ot: "OT-1043", cliente: "Plásticos MX", pieza: "Guía Turcite B", entrega: "08/11", avance: 90, estado: "🟢 A tiempo" },
  { ot: "OT-1045", cliente: "Minera Sol", pieza: "Placa de apoyo", entrega: "10/11", avance: 55, estado: "🟢 A tiempo" },
  { ot: "OT-1047", cliente: "Automotriz Bajío", pieza: "Flecha secundaria", entrega: "12/11", avance: 20, estado: "🟢 A tiempo" },
];

const maquinas = [
  { nombre: "OKK MC-112", estado: "OPERANDO" },
  { nombre: "CNC Haas VF-2", estado: "PARADA" },
  { nombre: "Torno Mazak QT-200", estado: "MANT." },
  { nombre: "Mandrinadora TOS", estado: "OPERANDO" },
  { nombre: "Rectificadora J&S", estado: "OPERANDO" },
  { nombre: "Fresadora Bridgeport", estado: "PARADA" },
  { nombre: "Torno paralelo", estado: "OPERANDO" },
];

const carga = [
  { tecnico: "M. Ríos", ot: 5, horas: 38, meta: 40, nota: "Turno A" },
  { tecnico: "L. Torres", ot: 4, horas: 36, meta: 40, nota: "Turno A" },
  { tecnico: "C. Vega", ot: 3, horas: 41, meta: 40, nota: "14 h extra" },
  { tecnico: "P. Lara", ot: 2, horas: 30, meta: 40, nota: "Turno B" },
  { tecnico: "R. Gómez", ot: 2, horas: 34, meta: 40, nota: "Turno A" },
  { tecnico: "J. Méndez", ot: 2, horas: 0, meta: 40, nota: "Falta hoy" },
];

const alertas = [
  { nivel: "🔴", texto: "OT-1039 atrasada 3 días (Minera Sol · buje bronce)." },
  { nivel: "🔴", texto: "Certificación CNC vencida en 2 técnicos: M. Ríos y J. Méndez." },
  { nivel: "🟡", texto: "Material faltante: Turcite B (stock 1, mínimo 2) para OT-1043." },
  { nivel: "🟡", texto: "C. Vega acumula 14 h extra: revisar asignación de la semana." },
  { nivel: "🟡", texto: "Plano OT-1050 sin liberar por el cliente (rev. C)." },
];

function Barra({ pct }: { pct: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-3 w-24 border border-border" aria-label={`Avance ${pct}%`}>
        <div className="h-full bg-foreground" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs">{pct}%</span>
    </div>
  );
}

function DashboardGerente() {
  return (
    <Shell
      title="Mi dashboard"
      actions={
        <>
          <Link to="/produccion" className="wf-btn inline-flex items-center">
            Ver Producción
          </Link>
          <Link to="/ordenes" className="wf-btn wf-btn-primary inline-flex items-center">
            + Nueva OT
          </Link>
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["OT en proceso", "12"],
          ["Cumplimiento del programa", "78%"],
          ["Entregas esta semana", "9"],
          ["Paros hoy", "2 · 95 min"],
        ].map(([l, v]) => (
          <Box key={l}>
            <div className="text-xs uppercase">{l}</div>
            <div className="mt-2 text-3xl font-bold">{v}</div>
          </Box>
        ))}
      </div>

      <Box title="Entregas comprometidas (próximos 7 días)">
        <Table
          cols={["OT", "Cliente", "Pieza", "Entrega", "Avance", "Estado"]}
          rows={entregas.map((e) => [
            e.ot,
            e.cliente,
            e.pieza,
            e.entrega,
            <Barra key="b" pct={e.avance} />,
            <Tag key="e">{e.estado}</Tag>,
          ])}
        />
      </Box>

      <div className="grid gap-4 lg:grid-cols-5">
        <Box title="Máquinas y disponibilidad" className="lg:col-span-3">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
            {maquinas.map((m) => (
              <div key={m.nombre} className="wf-box flex min-h-20 flex-col gap-1 p-2 text-xs">
                <div className="font-bold leading-tight">{m.nombre}</div>
                <Tag>{m.estado}</Tag>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">5 de 7 máquinas disponibles · 2 paradas (1 por falla, 1 por falta de operador).</p>
        </Box>

        <Box title="Indicadores de planta (hoy)" className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              ["Piezas buenas", "340"],
              ["Piezas rechazadas", "6"],
              ["Retrabajos", "2"],
              ["Horas extra", "14 h"],
              ["Asistencia", "13 de 16"],
              ["OT cerradas", "4"],
            ].map(([l, v]) => (
              <div key={l} className="wf-box p-2">
                <div className="text-muted-foreground">{l}</div>
                <div className="text-base font-bold">{v}</div>
              </div>
            ))}
          </div>
        </Box>
      </div>

      <Box title="Carga del personal (semana en curso)">
        <Table
          cols={["Técnico", "OT asignadas", "Horas registradas", "Meta", "Ocupación", "Nota"]}
          rows={carga.map((c) => [
            c.tecnico,
            String(c.ot),
            `${c.horas} h`,
            `${c.meta} h`,
            <Barra key="b" pct={Math.round((c.horas / c.meta) * 100)} />,
            <Tag key="n">{c.nota}</Tag>,
          ])}
        />
      </Box>

      <Box title="⚠ Alertas para el gerente">
        <ul className="divide-y divide-dashed divide-border border-y border-dashed border-border">
          {alertas.map((a, i) => (
            <li key={i} className="flex items-start gap-2 py-2 text-sm">
              <span aria-hidden="true">{a.nivel}</span>
              <span>{a.texto}</span>
            </li>
          ))}
        </ul>
      </Box>
    </Shell>
  );
}
