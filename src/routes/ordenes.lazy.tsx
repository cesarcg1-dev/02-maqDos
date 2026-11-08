import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Box, Btn, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";
import { dbInsert } from "@/lib/db";
import { insforge } from "@/lib/insforge";
import { useOrdenes } from "@/hooks/use-ordenes";

export const Route = createLazyFileRoute("/ordenes")({
  component: Ordenes,
});

type Filtro = "Todas" | "pendiente" | "en_proceso" | "calidad" | "terminado";

const ICONO: Record<string, string> = {
  pendiente: "⚪",
  en_proceso: "🟡",
  calidad: "🔵",
  terminado: "🟢",
  cancelada: "⛔",
};

const ETIQUETA: Record<string, string> = {
  pendiente: "Pendiente",
  en_proceso: "En proceso",
  calidad: "Calidad",
  terminado: "Terminado",
};

function Barra({ pct }: { pct: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-3 w-20 border border-border" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full bg-foreground" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-bold">{pct}%</span>
    </div>
  );
}

function Ordenes() {
  const { data, clientes, cotizaciones, cargando, error, recargar } = useOrdenes();
  const [view, setView] = useState<"kanban" | "lista">("lista");
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("Todas");
  const alta = useToggle();

  const q = busqueda.trim().toLowerCase();
  const visibles = data.filter((orden) => {
    const coincide = q === "" || [orden.mascara, orden.cliente_nombre, orden.pieza].some((v) => v.toLowerCase().includes(q));
    const estado = filtro === "Todas" || orden.estado === filtro;
    return coincide && estado;
  });

  const abiertas = data.filter((o) => o.estado !== "terminado" && o.estado !== "cancelada").length;
  const enPiso = data.filter((o) => o.estado === "en_proceso").length;
  const enCalidad = data.filter((o) => o.estado === "calidad").length;
  const terminadas = data.filter((o) => o.estado === "terminado").length;

  return (
    <Shell title="Órdenes de Trabajo" actions={<Btn primary onClick={alta.toggle}>+ Nueva OT</Btn>}>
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
            <input className="wf-input" placeholder="OT, cliente o pieza…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
          </label>
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Estado</span>
            <select className="wf-input min-w-40" value={filtro} onChange={(e) => setFiltro(e.target.value as Filtro)}>
              <option value="Todas">Todas</option>
              {["pendiente", "en_proceso", "calidad", "terminado"].map((e) => (
                <option key={e} value={e}>{ETIQUETA[e]}</option>
              ))}
            </select>
          </label>
          <div className="flex gap-2">
            <Btn primary={view === "lista"} onClick={() => setView("lista")}>☰ Lista</Btn>
            <Btn primary={view === "kanban"} onClick={() => setView("kanban")}>▦ Kanban</Btn>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {cargando ? "Cargando órdenes…" : `${visibles.length} de ${data.length} OT`}
        </p>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </Box>

      {visibles.length === 0 && !cargando ? (
        <Box><p className="text-sm text-muted-foreground">No hay OT que coincidan con la búsqueda o el filtro.</p></Box>
      ) : view === "lista" ? (
        <Box title="Listado de órdenes de trabajo">
          <Table
            cols={["OT", "Cliente", "Pieza", "Inicio", "Entrega", "Piezas", "Avance", "Estado", "Detalle"]}
            rows={visibles.map((orden) => [
              <span key="ot" className="font-bold">{orden.mascara}</span>,
              orden.cliente_nombre,
              orden.pieza,
              orden.fecha_inicio ?? "—",
              orden.fecha_entrega,
              `${orden.piezas_terminadas} / ${orden.cantidad_piezas}`,
              <Barra key="av" pct={orden.avance} />,
              <Tag key="es">{ICONO[orden.estado]} {ETIQUETA[orden.estado] ?? orden.estado}</Tag>,
              <Link key="ver" to="/avance" search={{ ot: orden.mascara }} className="wf-btn inline-flex items-center">Ver detalle</Link>,
            ])}
          />
        </Box>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {["pendiente", "en_proceso", "calidad", "terminado"].map((estado) => {
            const items = visibles.filter((o) => o.estado === estado);
            return (
              <div key={estado} className="wf-placeholder min-h-80 p-3">
                <div className="mb-3 flex justify-between text-sm font-bold">
                  <span>{ICONO[estado]} {ETIQUETA[estado]}</span>
                  <span>({items.length})</span>
                </div>
                {items.length === 0 ? (
                  <p className="text-xs text-muted-foreground">Sin OT.</p>
                ) : (
                  items.map((orden) => (
                    <Link key={orden.id} to="/avance" search={{ ot: orden.mascara }} className="wf-box mb-3 block bg-background p-3 text-xs hover:bg-muted">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold">{orden.mascara}</span>
                        <span>{orden.fecha_entrega}</span>
                      </div>
                      <div className="mt-1">{orden.cliente_nombre}</div>
                      <div className="text-muted-foreground">{orden.pieza}</div>
                      <div className="mt-2"><Barra pct={orden.avance} /></div>
                      <div className="mt-1 text-muted-foreground">{orden.piezas_terminadas} / {orden.cantidad_piezas} piezas</div>
                      <div className="mt-2 font-bold underline">Ver detalle</div>
                    </Link>
                  ))
                )}
              </div>
            );
          })}
        </div>
      )}

      <FormPanel title="Nueva OT" open={alta.open} onClose={alta.toggle} hideFooter id="P-09.1 · Nueva OT">
        <AltaOt clientes={clientes} cotizaciones={cotizaciones} onGuardado={async () => { await recargar(); alta.toggle(); }} onCancelar={alta.toggle} />
      </FormPanel>
    </Shell>
  );
}

function AltaOt({
  clientes,
  cotizaciones,
  onGuardado,
  onCancelar,
}: {
  clientes: { id: number; razon_social: string }[];
  cotizaciones: { id: number; mascara: string; cliente_id: number; descripcion: string }[];
  onGuardado: () => void;
  onCancelar: () => void;
}) {
  const [clienteId, setClienteId] = useState<number | "">("");
  const [cotizacionId, setCotizacionId] = useState<number | "">("");
  const [pieza, setPieza] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaEntrega, setFechaEntrega] = useState("");
  const [prioridad, setPrioridad] = useState("media");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filtra cotizaciones del cliente seleccionado
  const cotsDelCliente = cotizacionId ? cotizaciones : cotizaciones.filter((c) => (clienteId ? c.cliente_id === Number(clienteId) : true));

  async function guardar(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError(null);
    if (!clienteId) { setError("Selecciona un cliente."); return; }
    if (!pieza.trim()) { setError("La pieza es obligatoria."); return; }
    if (!fechaEntrega) { setError("La fecha de entrega es obligatoria."); return; }
    setGuardando(true);
    try {
      await insforge.auth.getCurrentUser();
      await dbInsert("ordenes", {
        cliente_id: Number(clienteId),
        cotizacion_id: cotizacionId ? Number(cotizacionId) : null,
        pieza: pieza.trim(),
        cantidad_piezas: cantidad,
        fecha_inicio: fechaInicio || null,
        fecha_entrega: fechaEntrega,
        prioridad,
        estado: "pendiente",
      });
      onGuardado();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo guardar");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form className="grid gap-3 md:grid-cols-2">
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Cliente</span>
        <select className="wf-input" value={clienteId} onChange={(e) => setClienteId(e.target.value ? Number(e.target.value) : "")}>
          <option value="">— Selecciona —</option>
          {clientes.map((c) => (<option key={c.id} value={c.id}>{c.razon_social}</option>))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Cotización origen (opcional)</span>
        <select className="wf-input" value={cotizacionId} onChange={(e) => setCotizacionId(e.target.value ? Number(e.target.value) : "")}>
          <option value="">— Ninguna —</option>
          {cotsDelCliente.map((c) => (<option key={c.id} value={c.id}>{c.mascara} · {c.descripcion}</option>))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs md:col-span-2">
        <span className="font-bold">Pieza</span>
        <input className="wf-input" value={pieza} onChange={(e) => setPieza(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Cantidad de piezas</span>
        <input type="number" min={1} className="wf-input" value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Prioridad</span>
        <select className="wf-input" value={prioridad} onChange={(e) => setPrioridad(e.target.value)}>
          <option value="baja">Baja</option>
          <option value="media">Media</option>
          <option value="alta">Alta</option>
          <option value="urgente">Urgente</option>
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Fecha de inicio</span>
        <input type="date" className="wf-input" value={fechaInicio} onChange={(e) => setFechaInicio(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Fecha de entrega</span>
        <input type="date" className="wf-input" value={fechaEntrega} onChange={(e) => setFechaEntrega(e.target.value)} />
      </label>
      {error && <p className="md:col-span-2 text-xs text-red-600">{error}</p>}
      <div className="md:col-span-2 flex justify-end gap-2">
        <button type="button" className="wf-btn" onClick={onCancelar}>Cancelar</button>
        <button type="button" className="wf-btn" disabled={guardando} onClick={() => guardar()}>{guardando ? "Guardando…" : "Guardar"}</button>
      </div>
    </form>
  );
}
