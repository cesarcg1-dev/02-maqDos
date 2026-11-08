import { createLazyFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Box, Shell, Table, Tag } from "@/components/wf";
import { useAvanceOt } from "@/hooks/use-avance-ot";
import { useOrdenes } from "@/hooks/use-ordenes";
import { DIAS, HOY, esFuturo } from "@/lib/avance";

export const Route = createLazyFileRoute("/avance")({
  component: Avance,
});

function Celda({ cantidad, fecha }: { cantidad: number | undefined; fecha: string }) {
  if (esFuturo(fecha)) return <td className="p-1.5 text-center opacity-40" title="No aplica aún">—</td>;
  if (cantidad === undefined) return <td className="p-1.5 text-center text-muted-foreground" title="En espera / pendiente">·</td>;
  return <td className="p-1.5 text-center font-bold">{cantidad}</td>;
}

function capFirst(s: string) { return s.charAt(0).toUpperCase() + s.slice(1); }

function Avance() {
  const navigate = useNavigate();
  const { data: ordenes } = useOrdenes();
  const { ot: otUrl } = Route.useSearch();
  const [otMask, setOtMask] = useState<string>(otUrl ?? "");
  useEffect(() => {
    if (!otMask && ordenes[0]?.mascara) setOtMask(ordenes[0].mascara);
  }, [ordenes, otMask]);
  const effectiveMask = otMask || ordenes[0]?.mascara || "";
  const { orden: ordenDb, operaciones, capturas: capsDb, cargando, error } = useAvanceOt(effectiveMask || undefined);

  if (cargando) {
    return <Shell title="Avance de la OT"><Box><p className="text-sm">Cargando…</p></Box></Shell>;
  }
  if (error || !ordenDb) {
    return <Shell title="Avance de la OT"><Box><p className="text-sm text-red-600">{error ?? "OT no encontrada."}</p></Box></Shell>;
  }

  // Cálculo del resumen a partir de los datos de la base (sin depender de avance.ts)
  type ProcesoResumen = {
    proceso: string;
    operador: string;
    maquina: string;
    porDia: Record<string, number>;
    hechas: number;
    rechazadas: number;
    horas: number;
    pct: number;
  };
  const procesos: ProcesoResumen[] = operaciones.map((op) => {
    const regs = capsDb.filter((c) => c.operacion_id === op.id);
    const porDia: Record<string, number> = {};
    let hechas = 0;
    let rechazadas = 0;
    let horas = 0;
    for (const r of regs) {
      porDia[r.fecha] = (porDia[r.fecha] ?? 0) + r.buenas;
      hechas += r.buenas;
      rechazadas += r.rechazadas;
      horas += r.horas;
    }
    return {
      proceso: capFirst(op.proceso),
      operador: op.empleado_nombre ?? "",
      maquina: op.maquina_nombre ?? "",
      porDia,
      hechas,
      rechazadas,
      horas,
      pct: ordenDb.cantidad_piezas > 0 ? Math.min(100, Math.round((hechas / ordenDb.cantidad_piezas) * 100)) : 0,
    };
  });
  const porDiaTotal: Record<string, number> = {};
  for (const p of procesos) {
    for (const [f, q] of Object.entries(p.porDia)) {
      porDiaTotal[f] = (porDiaTotal[f] ?? 0) + q;
    }
  }
  const terminadas = procesos.length > 0 ? Math.min(...procesos.map((p) => p.hechas)) : 0;
  const buenasTotal = procesos.reduce((t, p) => t + p.hechas, 0);
  const rechazadasTotal = procesos.reduce((t, p) => t + p.rechazadas, 0);
  const horasTotal = procesos.reduce((t, p) => t + p.horas, 0);
  const pctTotal = ordenDb.cantidad_piezas > 0 ? Math.min(100, Math.round((terminadas / ordenDb.cantidad_piezas) * 100)) : 0;
  const capturasCount = capsDb.length;
  const activos = procesos.filter((p) => p.hechas > 0).length;

  const orden = {
    cliente: ordenDb.cliente_nombre,
    pieza: ordenDb.pieza,
    piezas: ordenDb.cantidad_piezas,
    entrega: ordenDb.fecha_entrega,
    ot: ordenDb.mascara,
  };

  const resumen = {
    orden: ordenDb,
    procesos,
    porDia: porDiaTotal,
    terminadas,
    pct: pctTotal,
    buenas: buenasTotal,
    rechazadas: rechazadasTotal,
    horas: horasTotal,
    capturas: capturasCount,
  };

  return (
    <Shell
      title="Avance de la OT"
      actions={
        <>
          <Link to="/produccion" className="wf-btn inline-flex items-center">Producción</Link>
          <Link to="/captura" search={{ ot: orden.ot }} className="wf-btn wf-btn-primary inline-flex items-center">+ Capturar piezas</Link>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Piezas terminadas", `${resumen.terminadas} / ${orden.piezas}`],
          ["Avance de la orden", `${resumen.pct}%`],
          ["Capturas registradas", String(resumen.capturas)],
          ["Horas registradas", `${resumen.horas} h`],
        ].map(([etiqueta, valor]) => (
          <Box key={etiqueta}>
            <div className="text-xs uppercase">{etiqueta}</div>
            <div className="mt-2 text-3xl font-bold">{valor}</div>
          </Box>
        ))}
      </div>

      <Box>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Orden de trabajo</span>
            <select className="wf-input min-w-64" value={effectiveMask} onChange={(e) => navigate({ to: "/avance", search: { ot: e.target.value } })}>
              {ordenes.map((o) => (
                <option key={o.id} value={o.mascara}>{o.mascara} · {o.cliente_nombre} · {o.pieza}</option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs">
            <div><div className="text-muted-foreground">Cliente</div><div className="font-bold">{orden.cliente}</div></div>
            <div><div className="text-muted-foreground">Pieza</div><div className="font-bold">{orden.pieza}</div></div>
            <div><div className="text-muted-foreground">Piezas de la orden</div><div className="font-bold">{orden.piezas}</div></div>
            <div><div className="text-muted-foreground">Entrega</div><div className="font-bold">{orden.entrega}</div></div>
            <div><div className="text-muted-foreground">Procesos activos</div><div className="font-bold">{activos} de {resumen.procesos.length}</div></div>
          </div>
        </div>
      </Box>

      <Box title="Avance total de la orden">
        <div className="flex flex-wrap items-center gap-3">
          <div className="h-4 w-full max-w-md border-2 border-border" role="progressbar" aria-valuenow={resumen.pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-foreground" style={{ width: `${resumen.pct}%` }} />
          </div>
          <span className="text-sm font-bold">{resumen.pct}%</span>
        </div>
        <p className="mt-2 text-sm">{resumen.terminadas} / {orden.piezas} piezas terminadas (proceso completo)</p>
        <p className="mt-1 text-xs text-muted-foreground">El avance lo marca el proceso más atrasado. Se actualiza con cada captura de los operadores.</p>
        {resumen.capturas === 0 && (
          <p className="mt-2 text-xs">Sin capturas todavía: <Link to="/captura" search={{ ot: orden.ot }} className="underline">registra la primera</Link>.</p>
        )}
      </Box>

      <Box title="Captura diaria por proceso">
        <div className="hidden sm:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 border-b-2 border-border bg-background p-1.5 text-left">Proceso</th>
                  <th className="border-b-2 border-border p-1.5 text-left">Operador</th>
                  {DIAS.map((d) => (
                    <th key={d.iso} title={d.iso} className={`border-b-2 border-border p-1.5 text-center ${d.iso === HOY ? "bg-muted" : ""}`}>{d.etiqueta}</th>
                  ))}
                  <th className="border-b-2 border-border p-1.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {resumen.procesos.map((p) => (
                  <tr key={p.proceso} className="border-b border-dashed border-border">
                    <th scope="row" className="sticky left-0 z-10 bg-background p-1.5 text-left">
                      <div className="font-bold">{p.proceso}</div>
                      <div className="text-[10px] font-normal text-muted-foreground">{p.maquina}</div>
                    </th>
                    <td className="p-1.5 text-[11px]">{p.operador}</td>
                    {DIAS.map((d) => (<Celda key={d.iso} cantidad={p.porDia[d.iso]} fecha={d.iso} />))}
                    <td className="p-1.5 text-right font-bold">{p.hechas}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-border">
                  <th scope="row" className="sticky left-0 z-10 bg-background p-1.5 text-left">Total del día</th>
                  <td className="p-1.5 text-[11px] text-muted-foreground">{resumen.procesos.length} procesos</td>
                  {DIAS.map((d) => (
                    <td key={d.iso} className="p-1.5 text-center font-bold">{esFuturo(d.iso) ? "—" : (resumen.porDia[d.iso] ?? "·")}</td>
                  ))}
                  <td className="p-1.5 text-right font-bold">{resumen.buenas}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-3 sm:hidden">
          {resumen.procesos.map((p) => (
            <div key={p.proceso} className="wf-box p-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold">{p.proceso}</span>
                <Tag>{p.operador}</Tag>
              </div>
              <div className="mt-1 text-muted-foreground">{p.maquina}</div>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-2 flex-1 border border-border"><div className="h-full bg-foreground" style={{ width: `${p.pct}%` }} /></div>
                <span className="font-bold">{p.hechas} / {orden.piezas}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {DIAS.map((d) => (
                  <span key={d.iso} className={`wf-tag ${esFuturo(d.iso) ? "opacity-40" : ""}`}>{d.etiqueta}: {esFuturo(d.iso) ? "—" : (p.porDia[d.iso] ?? "·")}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 bg-foreground" /> Piezas hechas</span>
          <span className="flex items-center gap-1"><span className="font-bold">·</span> En espera / pendiente</span>
          <span className="flex items-center gap-1"><span className="font-bold">—</span> No aplica aún</span>
        </div>
      </Box>

      <Box title={`Últimas capturas de ${orden.ot}`}>
        {capsDb.length === 0 ? (
          <p className="text-sm text-muted-foreground">Todavía no hay capturas de esta orden. Registra la primera en /captura.</p>
        ) : (
          <Table cols={["Fecha", "Proceso", "Operador", "Buenas", "Rech.", "Horas", "Hora"]} rows={capsDb.slice().sort((a, b) => `${b.fecha} ${b.hora ?? ""}`.localeCompare(`${a.fecha} ${a.hora ?? ""}`)).slice(0, 10).map((c) => {
            const op = operaciones.find((o) => o.id === c.operacion_id);
            return [c.fecha, op?.proceso ?? "—", c.empleado_nombre ?? "—", String(c.buenas), String(c.rechazadas), `${c.horas} h`, c.hora ?? "—"];
          })} />
        )}
      </Box>
    </Shell>
  );
}
