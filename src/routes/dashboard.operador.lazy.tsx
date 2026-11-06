import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Box, Btn, Field, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";

export const Route = createLazyFileRoute("/dashboard/operador")({
  component: DashboardOperador,
});

const tareas = [
  "Montar pieza en OKK MC-112",
  "Verificar programa y herramientas",
  "Maquinar 10 piezas (flecha Ø50)",
  "Inspección dimensional de la primera pieza",
  "Reportar cierre y limpiar área",
];

const registros = [
  ["08:40", "4", "0", "Acero 4140 Ø2\"", "Primera pieza OK"],
  ["10:15", "6", "1", "Acero 4140 Ø2\"", "Rechazo por medida"],
  ["12:30", "5", "0", "Acero 4140 Ø2\"", "Sin novedad"],
];

const avisos = [
  { nivel: "🟡", texto: "Usar lentes y guantes para el desbaste de la flecha Ø50." },
  { nivel: "🔴", texto: "CNC Haas VF-2 fuera de servicio: no programar trabajo ahí." },
  { nivel: "🟢", texto: "Calidad liberó el plano rev. C de la OT-1042." },
];

function DashboardOperador() {
  const piezas = useToggle();
  const paro = useToggle();
  const [hechas, setHechas] = useState([true, true, true, false, false]);
  const completadas = hechas.filter(Boolean).length;

  return (
    <Shell
      title="Mi dashboard"
      actions={
        <>
          <Btn onClick={piezas.toggle}>+ Registrar piezas</Btn>
          <Btn primary onClick={paro.toggle}>+ Reportar paro</Btn>
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Mi OT de hoy", "1"],
          ["Piezas buenas hoy", "128"],
          ["Rechazadas hoy", "2"],
          ["Horas registradas", "6.5 h"],
        ].map(([l, v]) => (
          <Box key={l}>
            <div className="text-xs uppercase">{l}</div>
            <div className="mt-2 text-3xl font-bold">{v}</div>
          </Box>
        ))}
      </div>

      <Box title="Mi OT de hoy">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="wf-box p-3 text-xs">
            <div className="font-bold">OT-1042</div>
            <div className="text-muted-foreground">Aceros del Norte</div>
          </div>
          <div className="wf-box p-3 text-xs">
            <div className="font-bold">Flecha Ø50</div>
            <div className="text-muted-foreground">10 piezas</div>
          </div>
          <div className="wf-box p-3 text-xs">
            <div className="font-bold">OKK MC-112</div>
            <div className="text-muted-foreground">Nave B</div>
          </div>
          <div className="wf-box p-3 text-xs">
            <div className="font-bold">Entrega 07/11</div>
            <div className="text-muted-foreground">Prioridad alta</div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold uppercase">Avance</span>
          <div className="h-3 w-48 border border-border" aria-label="Avance 65%">
            <div className="h-full bg-foreground" style={{ width: "65%" }} />
          </div>
          <span className="text-xs font-bold">65%</span>
          <Tag>Alta</Tag>
          <Link to="/ordenes" className="wf-btn inline-flex items-center">
            Ver la OT
          </Link>
        </div>
      </Box>

      <Box title={`Mis tareas del día (${completadas} de ${tareas.length})`}>
        <div className="mb-3 h-3 w-full border border-border" aria-label={`${completadas} de ${tareas.length} tareas`}>
          <div className="h-full bg-foreground" style={{ width: `${(completadas / tareas.length) * 100}%` }} />
        </div>
        <ul className="space-y-2 text-sm">
          {tareas.map((t, i) => (
            <li key={t}>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={hechas[i]}
                  onChange={() => setHechas((h) => h.map((v, j) => (j === i ? !v : v)))}
                />
                <span className={hechas[i] ? "line-through text-muted-foreground" : ""}>{t}</span>
              </label>
            </li>
          ))}
        </ul>
      </Box>

      <Box title="Mi registro de piezas (hoy)">
        <Table
          cols={["Hora", "Buenas", "Rechazadas", "Material", "Nota"]}
          rows={registros.map((r) => [r[0], r[1], r[2], r[3], r[4]])}
        />
      </Box>

      <div className="grid gap-4 lg:grid-cols-5">
        <Box title="Mi asistencia" className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              ["Entrada", "07:58"],
              ["Salida", "—"],
              ["Retardo", "0 min"],
              ["Horas extra", "0.5 h"],
              ["Asistencia del mes", "98%"],
              ["Vacaciones disponibles", "8 días"],
            ].map(([l, v]) => (
              <div key={l} className="wf-box p-2">
                <div className="text-muted-foreground">{l}</div>
                <div className="text-base font-bold">{v}</div>
              </div>
            ))}
          </div>
        </Box>
        <Box title="Avisos para mí" className="lg:col-span-3">
          <ul className="divide-y divide-dashed divide-border border-y border-dashed border-border">
            {avisos.map((a, i) => (
              <li key={i} className="flex items-start gap-2 py-2 text-sm">
                <span aria-hidden="true">{a.nivel}</span>
                <span>{a.texto}</span>
              </li>
            ))}
          </ul>
        </Box>
      </div>

      <FormPanel title="Registrar piezas" open={piezas.open} onClose={piezas.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Orden de trabajo" options={["OT-1042"]} />
          <Field label="Máquina" options={["OKK MC-112"]} />
          <Field label="Piezas buenas" type="number" />
          <Field label="Piezas rechazadas" type="number" />
          <Field label="Horas trabajadas" type="number" />
          <Field label="Material consumido" />
        </div>
        <div className="mt-3">
          <Field label="Observaciones" area />
        </div>
      </FormPanel>

      <FormPanel title="Reportar paro de máquina" open={paro.open} onClose={paro.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Máquina" options={["OKK MC-112"]} />
          <Field label="Minutos detenida" type="number" />
          <Field label="Avisar a" options={["Supervisor de turno", "Mantenimiento interno"]} />
          <Field label="¿Afecta la entrega?" options={["No", "Sí, avisar al gerente"]} />
        </div>
        <div className="mt-3">
          <Field label="Motivo del paro" area />
        </div>
      </FormPanel>
    </Shell>
  );
}
