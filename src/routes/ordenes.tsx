import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Box, Btn, Field, FormPanel, Shell, Table, Tag, Upload, useToggle } from "@/components/wf";

export const Route = createFileRoute("/ordenes")({
  head: () => ({
    meta: [
      { title: "Órdenes de Trabajo · Producción del Taller" },
      { name: "description", content: "Wireframe del tablero Kanban de OT, alta de órdenes y registro de tiempos." },
      { property: "og:title", content: "Órdenes de Trabajo · Producción del Taller" },
      { property: "og:description", content: "Tablero de OT, alta de órdenes y registro de tiempos y material." },
    ],
  }),
  component: Ordenes,
});

const cols = {
  Pendiente: ["OT-1050", "OT-1051"],
  "En Proceso": ["OT-1042", "OT-1045", "OT-1047"],
  "Control de Calidad": ["OT-1043"],
  Terminado: ["OT-1039", "OT-1040"],
};

function Ordenes() {
  const [view, setView] = useState<"kanban" | "lista">("kanban");
  const alta = useToggle();
  const tiempos = useToggle();
  return (
    <Shell
      title="Órdenes de Trabajo"
      actions={<><Btn onClick={tiempos.toggle}>⏱ Registrar tiempos</Btn><Btn primary onClick={alta.toggle}>+ Nueva OT</Btn></>}
    >
      <div className="flex gap-2">
        <Btn primary={view === "kanban"} onClick={() => setView("kanban")}>▦ Kanban</Btn>
        <Btn primary={view === "lista"} onClick={() => setView("lista")}>☰ Lista</Btn>
      </div>

      {view === "kanban" ? (
        <div className="grid gap-4 md:grid-cols-4">
          {Object.entries(cols).map(([c, items]) => (
            <div key={c} className="wf-placeholder min-h-80 p-3">
              <div className="mb-3 flex justify-between text-sm font-bold"><span>{c}</span><span>({items.length})</span></div>
              {items.map((o) => (
                <button key={o} onClick={alta.toggle} className="wf-box mb-3 block w-full bg-background p-3 text-left text-xs">
                  <div className="font-bold">{o}</div>
                  <div>Cliente: ________</div>
                  <div>Entrega: __/__</div>
                  <div className="mt-2"><Tag>Prioridad: Alta</Tag></div>
                </button>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <Box>
          <Table
            cols={["OT", "Cliente", "Pieza", "Prioridad", "Entrega", "Estado"]}
            rows={Object.entries(cols).flatMap(([c, items]) => items.map((o) => [o, "________", "________", <Tag>Media</Tag>, "__/__", <Tag>{c}</Tag>]))}
          />
        </Box>
      )}

      <FormPanel title="Alta / Detalle de OT" open={alta.open} onClose={alta.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Cliente" options={["Seleccionar..."]} />
          <Field label="Cotización origen" options={["COT-219", "COT-221"]} />
          <Field label="Prioridad" options={["Baja", "Media", "Alta", "Urgente"]} />
          <Field label="Fecha de entrega" type="date" />
          <Field label="Máquina asignada" options={["CNC Haas VF-2", "Torno Mazak"]} />
          <Field label="Técnico responsable" options={["Seleccionar..."]} />
        </div>
        <h3 className="mt-5 mb-2 text-sm font-bold">Asignación de materiales</h3>
        <Table cols={["Material", "Cant. asignada", "Stock disp."]} rows={[["Acero 4140 Ø2\"", "__ m", "12 m"], ["+ agregar", "", ""]]} />
        <div className="mt-4"><Upload label="Planos cargados" /></div>
        <div className="mt-3"><Field label="Instrucciones" area /></div>
      </FormPanel>

      <FormPanel title="Registro de tiempos y material usado" open={tiempos.open} onClose={tiempos.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Orden de trabajo" options={["OT-1042", "OT-1045"]} />
          <Field label="Técnico" options={["Seleccionar..."]} />
          <Field label="Hora inicio" type="time" />
          <Field label="Hora fin" type="time" />
          <Field label="Piezas maquinadas" type="number" />
          <Field label="Piezas rechazadas" type="number" />
        </div>
        <h3 className="mt-5 mb-2 text-sm font-bold">Material consumido de la orden</h3>
        <Table cols={["Material", "Asignado", "Consumido"]} rows={[["Acero 4140 Ø2\"", "6 m", "[ __ ]"], ["Inserto CBN", "4 pz", "[ __ ]"]]} />
        <div className="mt-3"><Field label="Observaciones" area /></div>
      </FormPanel>
    </Shell>
  );
}
