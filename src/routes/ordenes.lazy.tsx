import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Box, Btn, Field, FormPanel, Shell, Table, Tag, Upload, useToggle } from "@/components/wf";
import { useAvance } from "@/hooks/use-avance";
import { ESTADOS_OT, ORDENES_AVANCE, resumirOrden, type EstadoOt } from "@/lib/avance";

export const Route = createLazyFileRoute("/ordenes")({
  component: Ordenes,
});

type Filtro = "Todas" | EstadoOt;

const ICONO: Record<EstadoOt, string> = {
  Pendiente: "⚪",
  "En proceso": "🟡",
  Calidad: "🔵",
  Terminado: "🟢",
};

function Barra({ pct }: { pct: number }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="h-3 w-20 border border-border"
        role="progressbar"
        aria-label={`Avance ${pct}%`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <div className="h-full bg-foreground" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-bold">{pct}%</span>
    </div>
  );
}

function Ordenes() {
  const { capturas, listo } = useAvance();
  const [view, setView] = useState<"kanban" | "lista">("lista");
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("Todas");
  const alta = useToggle();
  const tiempos = useToggle();

  const q = busqueda.trim().toLowerCase();
  const visibles = ORDENES_AVANCE.filter((orden) => {
    const coincide =
      q === "" || [orden.ot, orden.cliente, orden.pieza].some((valor) => valor.toLowerCase().includes(q));
    const estado = filtro === "Todas" || orden.estado === filtro;
    return coincide && estado;
  });

  const abiertas = ORDENES_AVANCE.filter((o) => o.estado !== "Terminado").length;
  const enPiso = ORDENES_AVANCE.filter((o) => o.estado === "En proceso").length;
  const enCalidad = ORDENES_AVANCE.filter((o) => o.estado === "Calidad").length;
  const terminadas = ORDENES_AVANCE.filter((o) => o.estado === "Terminado").length;

  return (
    <Shell
      title="Órdenes de Trabajo"
      actions={
        <>
          <Btn onClick={tiempos.toggle}>⏱ Registrar tiempos</Btn>
          <Btn primary onClick={alta.toggle}>+ Nueva OT</Btn>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["OT abiertas", String(abiertas)],
          ["En piso", String(enPiso)],
          ["En calidad", String(enCalidad)],
          ["Terminadas", String(terminadas)],
        ].map(([etiqueta, valor]) => (
          <Box key={etiqueta}>
            <div className="text-xs uppercase">{etiqueta}</div>
            <div className="mt-2 text-3xl font-bold">{valor}</div>
          </Box>
        ))}
      </div>

      <Box>
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex min-w-56 flex-1 flex-col gap-1 text-xs">
            <span className="font-bold">Buscar</span>
            <input
              className="wf-input"
              placeholder="OT, cliente o pieza…"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Estado</span>
            <select
              className="wf-input min-w-40"
              value={filtro}
              onChange={(e) => setFiltro(e.target.value as Filtro)}
            >
              <option value="Todas">Todas</option>
              {ESTADOS_OT.map((estado) => (
                <option key={estado} value={estado}>
                  {estado}
                </option>
              ))}
            </select>
          </label>
          <div className="flex gap-2">
            <Btn primary={view === "lista"} onClick={() => setView("lista")}>
              ☰ Lista
            </Btn>
            <Btn primary={view === "kanban"} onClick={() => setView("kanban")}>
              ▦ Kanban
            </Btn>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {listo ? `${visibles.length} de ${ORDENES_AVANCE.length} OT` : "Cargando capturas…"}
        </p>
      </Box>

      {visibles.length === 0 ? (
        <Box>
          <p className="text-sm text-muted-foreground">
            No hay OT que coincidan con la búsqueda o el filtro.
          </p>
        </Box>
      ) : view === "lista" ? (
        <Box title="Listado de órdenes de trabajo">
          <Table
            cols={["OT", "Cliente", "Pieza", "Inicio", "Entrega", "Piezas", "Avance", "Estado", "Detalle"]}
            rows={visibles.map((orden) => {
              const resumen = resumirOrden(capturas, orden.ot);
              return [
                <span key="ot" className="font-bold">
                  {orden.ot}
                </span>,
                orden.cliente,
                orden.pieza,
                orden.inicio,
                orden.entrega,
                `${resumen?.terminadas ?? 0} / ${orden.piezas}`,
                <Barra key="av" pct={resumen?.pct ?? 0} />,
                <Tag key="es">
                  {ICONO[orden.estado]} {orden.estado}
                </Tag>,
                <Link
                  key="ver"
                  to="/avance"
                  search={{ ot: orden.ot }}
                  className="wf-btn inline-flex items-center"
                >
                  Ver detalle
                </Link>,
              ];
            })}
          />
        </Box>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {ESTADOS_OT.map((estado) => {
            const items = visibles.filter((orden) => orden.estado === estado);
            return (
              <div key={estado} className="wf-placeholder min-h-80 p-3">
                <div className="mb-3 flex justify-between text-sm font-bold">
                  <span>
                    {ICONO[estado]} {estado}
                  </span>
                  <span>({items.length})</span>
                </div>
                {items.length === 0 ? (
                  <p className="text-xs text-muted-foreground">Sin OT.</p>
                ) : (
                  items.map((orden) => {
                    const resumen = resumirOrden(capturas, orden.ot);
                    return (
                      <Link
                        key={orden.ot}
                        to="/avance"
                        search={{ ot: orden.ot }}
                        className="wf-box mb-3 block bg-background p-3 text-xs hover:bg-muted"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold">{orden.ot}</span>
                          <span>{orden.entrega}</span>
                        </div>
                        <div className="mt-1">{orden.cliente}</div>
                        <div className="text-muted-foreground">{orden.pieza}</div>
                        <div className="mt-2">
                          <Barra pct={resumen?.pct ?? 0} />
                        </div>
                        <div className="mt-1 text-muted-foreground">
                          {resumen?.terminadas ?? 0} / {orden.piezas} piezas
                        </div>
                        <div className="mt-2 font-bold underline">Ver detalle</div>
                      </Link>
                    );
                  })
                )}
              </div>
            );
          })}
        </div>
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
