import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Box, Shell, Table } from "@/components/wf";
import { useAvanceOt } from "@/hooks/use-avance-ot";
import { useOrdenes } from "@/hooks/use-ordenes";
import { guardarCapturaDB } from "@/hooks/use-avance-ot";

export const Route = createLazyFileRoute("/captura")({
  component: Captura,
});

function hoyIso() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function Captura() {
  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const { data: ordenes } = useOrdenes();
  const [otMask, setOtMask] = useState<string>(params.get("ot") ?? "");
  const effectiveMask = otMask || ordenes[0]?.mascara || "";
  const { orden, operaciones, capturas, cargando, error, recargar } = useAvanceOt(effectiveMask || undefined);

  const [operacionId, setOperacionId] = useState<number | null>(null);
  const [fecha, setFecha] = useState(hoyIso());
  const [buenas, setBuenas] = useState("");
  const [rechazadas, setRechazadas] = useState("0");
  const [horas, setHoras] = useState("8");
  const [nota, setNota] = useState("");
  const [err, setErr] = useState("");
  const [aviso, setAviso] = useState("");
  const [guardando, setGuardando] = useState(false);

  // sincroniza operacionId cuando cambian las operaciones
  if (operacionId == null && operaciones.length > 0) {
    setOperacionId(operaciones[0]!.id);
  }
  const operacion = operaciones.find((o) => o.id === operacionId) ?? operaciones[0] ?? null;

  // empleado logueado
  const usuario = (() => {
    try { return JSON.parse(localStorage.getItem("taller.usuario") || "null"); } catch { return null; }
  })();
  const empleadoId = usuario?.empleado_id ?? operacion?.empleado_id ?? null;

  const recientes = capturas
    .slice()
    .sort((a, b) => `${b.fecha} ${b.hora ?? ""}`.localeCompare(`${a.fecha} ${a.hora ?? ""}`))
    .slice(0, 10);

  async function guardar() {
    setErr("");
    setAviso("");
    const piezas = Number(buenas);
    if (!orden) { setErr("Selecciona una OT."); return; }
    if (!operacion) { setErr("La OT no tiene procesos asignados."); return; }
    if (!fecha) { setErr("Elige la fecha del trabajo."); return; }
    if (!Number.isFinite(piezas) || piezas <= 0) { setErr("Escribe cuántas piezas buenas hiciste."); return; }
    if (!empleadoId) { setErr("Tu usuario no tiene empleado asignado."); return; }

    setGuardando(true);
    try {
      const ahora = new Date();
      const hora = `${String(ahora.getHours()).padStart(2, "0")}:${String(ahora.getMinutes()).padStart(2, "0")}`;
      await guardarCapturaDB({
        orden_id: orden.id,
        operacion_id: operacion.id,
        empleado_id: empleadoId,
        fecha,
        hora,
        buenas: Math.floor(piezas),
        rechazadas: Math.max(0, Math.floor(Number(rechazadas) || 0)),
        horas: Math.max(0, Number(horas) || 0),
        nota: nota.trim(),
      });
      setBuenas("");
      setRechazadas("0");
      setNota("");
      setAviso(`Guardado: ${Math.floor(piezas)} piezas de ${operacion.proceso} (${fecha}).`);
      await recargar();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "No se pudo guardar");
    } finally {
      setGuardando(false);
    }
  }

  if (cargando) {
    return (
      <Shell title="Capturar piezas">
        <Box><p className="text-sm">Cargando…</p></Box>
      </Shell>
    );
  }

  if (error || !orden) {
    return (
      <Shell title="Capturar piezas">
        <Box><p className="text-sm text-red-600">{error ?? "OT no encontrada."}</p></Box>
      </Shell>
    );
  }

  return (
    <Shell
      title="Capturar piezas"
      actions={
        <>
          <Link to="/avance" search={{ ot: orden.mascara }} className="wf-btn wf-btn-primary inline-flex items-center">
            Ver avance de la OT
          </Link>
        </>
      }
    >
      <Box title="Nueva captura">
        <form onSubmit={(e) => { e.preventDefault(); guardar(); }} className="grid gap-3 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Orden de trabajo</span>
            <select className="wf-input" value={otMask} onChange={(e) => { setOtMask(e.target.value); setOperacionId(null); setAviso(""); setErr(""); }}>
              {ordenes.filter((o) => o.estado !== "cancelada" && o.estado !== "terminado").map((o) => (
                <option key={o.id} value={o.mascara}>{o.mascara} · {o.cliente_nombre} · {o.pieza}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Proceso</span>
            <select className="wf-input" value={operacionId ?? ""} onChange={(e) => setOperacionId(Number(e.target.value))}>
              {operaciones.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.proceso} · {o.maquina_nombre ?? "sin máquina"}{o.empleado_nombre ? ` · ${o.empleado_nombre}` : ""}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Operador asignado</span>
            <div className="wf-box p-2 text-sm font-bold">{operacion?.empleado_nombre ?? "—"}</div>
          </div>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Fecha del trabajo</span>
            <input type="date" className="wf-input" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Piezas buenas</span>
            <input type="number" min={0} inputMode="numeric" className="wf-input" placeholder="0" value={buenas} onChange={(e) => setBuenas(e.target.value)} />
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Piezas rechazadas</span>
            <input type="number" min={0} inputMode="numeric" className="wf-input" value={rechazadas} onChange={(e) => setRechazadas(e.target.value)} />
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Horas trabajadas</span>
            <input type="number" min={0} step={0.5} inputMode="decimal" className="wf-input" value={horas} onChange={(e) => setHoras(e.target.value)} />
          </label>

          <label className="flex flex-col gap-1 text-xs md:col-span-2">
            <span className="font-bold">Nota (opcional)</span>
            <textarea className="wf-input h-16" placeholder="Ej. herramienta nueva, pieza rechazada por medida…" value={nota} onChange={(e) => setNota(e.target.value)} />
          </label>

          {err && <p role="alert" className="text-xs font-bold md:col-span-2 text-red-600">⚠ {err}</p>}
          {aviso && <p aria-live="polite" className="text-xs md:col-span-2">✓ {aviso}</p>}

          <div className="flex justify-end gap-2 md:col-span-2">
            <button type="button" className="wf-btn" disabled={guardando} onClick={() => guardar()}>{guardando ? "Guardando…" : "Guardar captura"}</button>
          </div>
        </form>
      </Box>

      <Box title={`Resumen de ${orden.mascara}`}>
        <p className="text-xs text-muted-foreground">
          Avance total: <strong>{orden.avance}%</strong> ({orden.piezas_terminadas} / {orden.cantidad_piezas} piezas). {operaciones.length} procesos en la ruta.
        </p>
      </Box>

      <Box title={`Últimas capturas de ${orden.mascara}`}>
        {recientes.length === 0 ? (
          <p className="text-sm text-muted-foreground">Todavía no hay capturas de esta orden. Registra la primera arriba.</p>
        ) : (
          <Table
            cols={["Fecha", "Proceso", "Operador", "Buenas", "Rech.", "Horas", "Hora", ""]}
            rows={recientes.map((c) => [
              c.fecha,
              operaciones.find((o) => o.id === c.operacion_id)?.proceso ?? "—",
              c.empleado_nombre ?? "—",
              String(c.buenas),
              String(c.rechazadas),
              `${c.horas} h`,
              c.hora ?? "—",
              <span key="x" />,
            ])}
          />
        )}
      </Box>
    </Shell>
  );
}
