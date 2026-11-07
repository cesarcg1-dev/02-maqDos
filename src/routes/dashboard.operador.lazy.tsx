import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Box, Btn, Field, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";
import { useAvance } from "@/hooks/use-avance";
import { HOY } from "@/lib/avance";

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

const avisos = [
  { nivel: "🟡", texto: "Usar lentes y guantes para el desbaste de la flecha Ø50." },
  { nivel: "🔴", texto: "CNC Haas VF-2 fuera de servicio: no programar trabajo ahí." },
  { nivel: "🟢", texto: "Calidad liberó el plano rev. C de la OT-1042." },
];

function DashboardOperador() {
  const paro = useToggle();
  const [hechas, setHechas] = useState([true, true, true, false, false]);
  const completadas = hechas.filter(Boolean).length;

  const { capturas } = useAvance();
  const deHoy = capturas
    .filter((c) => c.ot === "OT-1042" && c.fecha === HOY)
    .sort((a, b) => a.hora.localeCompare(b.hora));
  const buenasHoy = deHoy.reduce((total, c) => total + c.buenas, 0);
  const rechazadasHoy = deHoy.reduce((total, c) => total + c.rechazadas, 0);
  const horasHoy = deHoy.reduce((total, c) => total + c.horas, 0);

  return (
    <Shell
      title="Mi dashboard"
      actions={
        <>
          <Link to="/captura" className="wf-btn wf-btn-primary inline-flex items-center">
            + Registrar piezas
          </Link>
          <Btn onClick={paro.toggle}>+ Reportar paro</Btn>
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Mi OT de hoy", "1"],
          ["Piezas buenas hoy", String(buenasHoy)],
          ["Rechazadas hoy", String(rechazadasHoy)],
          ["Horas de la OT hoy", `${horasHoy} h`],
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

      <Box title="Registro de piezas de la OT (hoy)">
        {deHoy.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Todavía no hay capturas de hoy. Usa «+ Registrar piezas».
          </p>
        ) : (
          <Table
            cols={["Hora", "Proceso", "Buenas", "Rechazadas", "Nota"]}
            rows={deHoy.map((c) => [
              c.hora,
              c.proceso,
              String(c.buenas),
              String(c.rechazadas),
              c.nota || "—",
            ])}
          />
        )}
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
