import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { Box, Btn, Field, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";

export const Route = createLazyFileRoute("/produccion")({
  component: Produccion,
});

const avances = [
  { ot: "OT-1042", cliente: "Aceros del Norte", pieza: "Flecha Ø50", maquina: "OKK MC-112", tecnico: "M. Ríos", avance: 65, inicio: "01/11", entrega: "07/11", semaforo: "🟡 En tiempo" },
  { ot: "OT-1043", cliente: "Plásticos MX", pieza: "Guía Turcite B", maquina: "Rectificadora J&S", tecnico: "L. Torres", avance: 90, inicio: "02/11", entrega: "08/11", semaforo: "🟢 A tiempo" },
  { ot: "OT-1039", cliente: "Minera Sol", pieza: "Buje bronce", maquina: "Torno paralelo", tecnico: "C. Vega", avance: 40, inicio: "28/10", entrega: "05/11", semaforo: "🔴 ATRASADA" },
  { ot: "OT-1045", cliente: "Minera Sol", pieza: "Placa de apoyo", maquina: "Mandrinadora TOS", tecnico: "P. Lara", avance: 55, inicio: "03/11", entrega: "10/11", semaforo: "🟢 A tiempo" },
  { ot: "OT-1047", cliente: "Automotriz Bajío", pieza: "Flecha secundaria", maquina: "OKK MC-112", tecnico: "M. Ríos", avance: 20, inicio: "04/11", entrega: "12/11", semaforo: "🟢 A tiempo" },
];

const maquinasAhora = [
  { nombre: "OKK MC-112", estado: "OPERANDO", detalle: "OT-1042 · 65%" },
  { nombre: "CNC Haas VF-2", estado: "PARADA", detalle: "Husillo · 95 min" },
  { nombre: "Torno Mazak QT-200", estado: "MANT.", detalle: "Preventivo 600 h" },
  { nombre: "Mandrinadora TOS", estado: "OPERANDO", detalle: "OT-1045 · 55%" },
  { nombre: "Rectificadora J&S", estado: "OPERANDO", detalle: "OT-1043 · 90%" },
  { nombre: "Fresadora Bridgeport", estado: "PARADA", detalle: "Sin operador · 180 min" },
  { nombre: "Torno paralelo", estado: "OPERANDO", detalle: "OT-1039 · 40%" },
];

const tecnicos = [
  { tecnico: "M. Ríos", piezas: 128, rechazadas: 2, horas: "8.0", cumplimiento: "92%" },
  { tecnico: "L. Torres", piezas: 96, rechazadas: 1, horas: "7.5", cumplimiento: "96%" },
  { tecnico: "C. Vega", piezas: 74, rechazadas: 3, horas: "8.0", cumplimiento: "78%" },
  { tecnico: "P. Lara", piezas: 42, rechazadas: 0, horas: "6.0", cumplimiento: "88%" },
];

const cola = [
  { ot: "OT-1050", cliente: "Automotriz Bajío", pieza: "Herramental estampado", entrega: "14/11", prioridad: "Alta" },
  { ot: "OT-1051", cliente: "Plásticos MX", pieza: "Guía Turcite B (repos.)", entrega: "16/11", prioridad: "Media" },
  { ot: "OT-1048", cliente: "Minera Sol", pieza: "Buje bronce ×5", entrega: "18/11", prioridad: "Urgente" },
];

const alertas = [
  { nivel: "🔴", texto: "OT-1039 atrasada (Minera Sol · buje bronce) — 3 días de retraso" },
  { nivel: "🟡", texto: "Material faltante: Turcite B lámina (stock 1, mínimo 2) — OT-1043" },
  { nivel: "🟡", texto: "Plano OT-1050 sin liberar (rev. C pendiente del cliente)" },
  { nivel: "🔴", texto: "Retrabajo OT-0981: 2 flechas rechazadas en rectificadora" },
  { nivel: "🟢", texto: "OT-1043 pasó control de calidad (1 rechazo corregido)" },
];

function AvanceBar({ pct }: { pct: number }) {
  return (
    <div className="h-3 w-24 border border-border" aria-label={`Avance ${pct}%`}>
      <div className="h-full bg-foreground" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Produccion() {
  const paro = useToggle();
  return (
    <Shell
      title="Producción"
      actions={
        <>
          <Btn onClick={paro.toggle}>+ Reportar paro</Btn>
          <Link to="/ordenes" className="wf-btn inline-flex items-center">⏱ Registrar tiempos</Link>
          <Link to="/ordenes" className="wf-btn wf-btn-primary inline-flex items-center">+ Nueva OT</Link>
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["OT en proceso", "12"],
          ["Piezas hoy", "340 ✓ / 6 ✗"],
          ["Avance vs programa", "78%"],
          ["Paros de máquina hoy", "2 · 95 min"],
        ].map(([l, v]) => (
          <Box key={l}>
            <div className="text-xs uppercase">{l}</div>
            <div className="mt-2 text-3xl font-bold">{v}</div>
          </Box>
        ))}
      </div>

      <Box title="Avance por OT">
        <Table
          cols={["OT", "Inicio", "Cliente", "Pieza", "Máquina", "Técnico", "Avance", "Entrega", "Estado", "Detalle"]}
          rows={avances.map((a) => [
            a.ot,
            a.inicio,
            a.cliente,
            a.pieza,
            a.maquina,
            a.tecnico,
            <span key="b" className="flex items-center gap-2"><AvanceBar pct={a.avance} />{a.avance}%</span>,
            a.entrega,
            <Tag key="e">{a.semaforo}</Tag>,
            <Link key="v" to="/avance" search={{ ot: a.ot }} className="wf-btn inline-flex items-center">Ver detalle</Link>,
          ])}
        />
      </Box>

      <div className="grid gap-4 lg:grid-cols-5">
        <Box title="Estado de máquinas ahora" className="lg:col-span-3">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
            {maquinasAhora.map((m) => (
              <div key={m.nombre} className="wf-box flex min-h-20 flex-col gap-1 p-2 text-xs">
                <div className="font-bold leading-tight">{m.nombre}</div>
                <Tag>{m.estado}</Tag>
                <div className="text-muted-foreground">{m.detalle}</div>
              </div>
            ))}
          </div>
        </Box>
        <Box title="Cola de trabajo (próximas)" className="lg:col-span-2">
          <Table
            cols={["OT", "Pieza", "Entrega", "Prioridad"]}
            rows={cola.map((c) => [
              c.ot,
              <span key="p"><span className="font-bold">{c.cliente}</span><br />{c.pieza}</span>,
              c.entrega,
              <Tag key="pr">{c.prioridad}</Tag>,
            ])}
          />
        </Box>
      </div>

      <Box title="Eficiencia por técnico (hoy)">
        <Table
          cols={["Técnico", "Piezas buenas", "Rechazadas", "Horas", "Cumplimiento"]}
          rows={tecnicos.map((t) => [t.tecnico, String(t.piezas), String(t.rechazadas), t.horas, t.cumplimiento])}
        />
      </Box>

      <Box title="⚠ Alertas de producción">
        <ul className="divide-y divide-dashed divide-border border-y border-dashed border-border">
          {alertas.map((a, i) => (
            <li key={i} className="flex items-start gap-2 py-2 text-sm">
              <span aria-hidden="true">{a.nivel}</span>
              <span>{a.texto}</span>
            </li>
          ))}
        </ul>
      </Box>

      <FormPanel title="Reportar paro de máquina" open={paro.open} onClose={paro.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Máquina" options={maquinasAhora.map((m) => m.nombre)} />
          <Field label="OT relacionada (opcional)" options={["Sin OT", ...avances.map((a) => a.ot)]} />
          <Field label="Minutos detenida" type="number" />
          <Field label="Aviso a" options={["Mantenimiento interno", "Taller externo HORME", "Supervisor de turno"]} />
        </div>
        <div className="mt-3"><Field label="Motivo del paro" area /></div>
      </FormPanel>
    </Shell>
  );
}
