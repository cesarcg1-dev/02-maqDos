import { createLazyFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Box, Btn, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";
import { dbInsert } from "@/lib/db";
import { insforge } from "@/lib/insforge";
import { useCotizaciones } from "@/hooks/use-cotizaciones";

export const Route = createLazyFileRoute("/cotizaciones")({
  component: Cotizaciones,
});

const ESTADOS = ["borrador", "enviada", "aceptada", "rechazada"] as const;
const ETIQUETAS: Record<string, string> = {
  borrador: "Borrador",
  enviada: "Enviada",
  aceptada: "Aceptada",
  rechazada: "Rechazada",
};
const APOYOS = ["grua", "extensiones", "montacargas", "permisos"] as const;
const ETIQUETA_APOYO: Record<string, string> = {
  grua: "Grúa",
  extensiones: "Extensiones",
  montacargas: "Montacargas",
  permisos: "Permisos",
};

function Cotizaciones() {
  const alta = useToggle();
  const { data, clientes, cargando, error, recargar } = useCotizaciones();
  const [filtro, setFiltro] = useState<string>("todas");

  const visibles = filtro === "todas" ? data : data.filter((c) => c.estado === filtro);

  const conteos = ESTADOS.reduce<Record<string, number>>((acc, e) => {
    acc[e] = data.filter((c) => c.estado === e).length;
    return acc;
  }, {});

  return (
    <Shell title="Panel de Cotizaciones" actions={<Btn primary onClick={alta.toggle}>+ Nueva cotización</Btn>}>
      <div className="grid gap-4 md:grid-cols-4">
        {ESTADOS.map((e) => (
          <Box key={e}>
            <div className="text-xs uppercase">{ETIQUETAS[e]}</div>
            <div className="text-3xl font-bold">{conteos[e] ?? 0}</div>
          </Box>
        ))}
      </div>

      <Box>
        <div className="mb-4 flex flex-wrap gap-2">
          <Btn primary={filtro === "todas"} onClick={() => setFiltro("todas")}>Todas</Btn>
          {ESTADOS.map((e) => (
            <Btn key={e} primary={filtro === e} onClick={() => setFiltro(e)}>{ETIQUETAS[e]}</Btn>
          ))}
        </div>
        {cargando && <p className="text-xs text-muted-foreground">Cargando cotizaciones…</p>}
        {error && <p className="text-xs text-red-600">{error}</p>}
        {!cargando && !error && (
          <Table
            cols={["Folio", "Cliente", "Concepto", "Monto", "Fecha", "Estado", ""]}
            rows={visibles.map((c) => [
              c.mascara,
              c.cliente_nombre,
              c.descripcion,
              `$${c.total.toFixed(2)}`,
              c.fecha,
              <Tag key="e">{ETIQUETAS[c.estado] ?? c.estado}</Tag>,
              <Btn key="ver" onClick={() => {}}>Ver</Btn>,
            ])}
          />
        )}
      </Box>

      <FormPanel title="Nueva cotización" open={alta.open} onClose={alta.toggle} hideFooter id="P-08.1 · Nueva cotización">
        <AltaCotizacion clientes={clientes} onGuardado={async () => { await recargar(); alta.toggle(); }} onCancelar={alta.toggle} />
      </FormPanel>
    </Shell>
  );
}

function AltaCotizacion({
  clientes,
  onGuardado,
  onCancelar,
}: {
  clientes: { id: number; razon_social: string }[];
  onGuardado: () => void;
  onCancelar: () => void;
}) {
  const [clienteId, setClienteId] = useState<number | "">("");
  const [descripcion, setDescripcion] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [horasDiseno, setHorasDiseno] = useState(0);
  const [horasMaquinado, setHorasMaquinado] = useState(0);
  const [costoHora, setCostoHora] = useState(0);
  const [apoyo, setApoyo] = useState<string[]>([]);
  const [notasApoyo, setNotasApoyo] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subtotal = (horasDiseno + horasMaquinado) * costoHora;
  const iva = Math.round(subtotal * 0.16 * 100) / 100;
  const total = subtotal + iva;

  function toggleApoyo(v: string) {
    setApoyo((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
  }

  async function guardar(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError(null);
    if (!clienteId) {
      setError("Selecciona un cliente.");
      return;
    }
    if (!descripcion.trim()) {
      setError("El concepto es obligatorio.");
      return;
    }
    setGuardando(true);
    try {
      await insforge.auth.getCurrentUser();
      await dbInsert("cotizaciones", {
        cliente_id: Number(clienteId),
        descripcion: descripcion.trim(),
        cantidad,
        horas_diseno: horasDiseno,
        horas_maquinado: horasMaquinado,
        costo_hora: costoHora,
        apoyo_cliente: apoyo,
        notas_apoyo: notasApoyo.trim() || null,
        subtotal,
        iva,
        total,
        estado: "borrador",
      });
      onGuardado();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo guardar");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form onSubmit={guardar} className="grid gap-3 md:grid-cols-2">
      <label className="flex flex-col gap-1 text-xs md:col-span-2">
        <span className="font-bold">Cliente</span>
        <select className="wf-input" value={clienteId} onChange={(e) => setClienteId(e.target.value ? Number(e.target.value) : "")}>
          <option value="">— Selecciona —</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>{c.razon_social}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs md:col-span-2">
        <span className="font-bold">Concepto del trabajo</span>
        <input className="wf-input" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Cantidad (piezas)</span>
        <input type="number" min={1} className="wf-input" value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Costo por hora</span>
        <input type="number" min={0} step="0.01" className="wf-input" value={costoHora} onChange={(e) => setCostoHora(Number(e.target.value))} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Horas diseño</span>
        <input type="number" min={0} step="0.5" className="wf-input" value={horasDiseno} onChange={(e) => setHorasDiseno(Number(e.target.value))} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Horas maquinado</span>
        <input type="number" min={0} step="0.5" className="wf-input" value={horasMaquinado} onChange={(e) => setHorasMaquinado(Number(e.target.value))} />
      </label>
      <div className="md:col-span-2">
        <span className="mb-1 block text-xs font-bold">Apoyo del cliente</span>
        <div className="flex flex-wrap gap-3">
          {APOYOS.map((a) => (
            <label key={a} className="flex items-center gap-1 text-xs">
              <input type="checkbox" checked={apoyo.includes(a)} onChange={() => toggleApoyo(a)} />
              {ETIQUETA_APOYO[a]}
            </label>
          ))}
        </div>
      </div>
      <label className="flex flex-col gap-1 text-xs md:col-span-2">
        <span className="font-bold">Notas de apoyo</span>
        <textarea className="wf-input h-16" value={notasApoyo} onChange={(e) => setNotasApoyo(e.target.value)} />
      </label>
      <div className="md:col-span-2 wf-box p-3 text-xs">
        <div>Subtotal: ${subtotal.toFixed(2)}</div>
        <div>IVA (16%): ${iva.toFixed(2)}</div>
        <div className="font-bold">Total: ${total.toFixed(2)}</div>
      </div>
      {error && <p className="md:col-span-2 text-xs text-red-600">{error}</p>}
      <div className="md:col-span-2 flex justify-end gap-2">
        <button type="button" className="wf-btn" onClick={onCancelar}>Cancelar</button>
        <button type="button" className="wf-btn" disabled={guardando} onClick={() => guardar()}>{guardando ? "Guardando…" : "Guardar"}</button>
      </div>
    </form>
  );
}
