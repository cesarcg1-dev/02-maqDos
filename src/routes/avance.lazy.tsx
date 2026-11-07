import { createLazyFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { Box, Shell, Tag } from "@/components/wf";
import { useAvance } from "@/hooks/use-avance";
import { DIAS, HOY, ORDENES_AVANCE, esFuturo, ordenPorOt, resumirOrden } from "@/lib/avance";

export const Route = createLazyFileRoute("/avance")({
  component: Avance,
});

function Celda({ cantidad, fecha }: { cantidad: number | undefined; fecha: string }) {
  if (esFuturo(fecha)) {
    return (
      <td className="p-1.5 text-center opacity-40" title="No aplica aún">
        —
      </td>
    );
  }
  if (cantidad === undefined) {
    return (
      <td className="p-1.5 text-center text-muted-foreground" title="En espera / pendiente">
        ·
      </td>
    );
  }
  return <td className="p-1.5 text-center font-bold">{cantidad}</td>;
}

function Avance() {
  const { capturas, listo } = useAvance();
  const navigate = useNavigate();
  const { ot: otUrl } = Route.useSearch();
  const ot = ordenPorOt(otUrl) ? otUrl : (ORDENES_AVANCE[0]?.ot ?? "");
  const resumen = resumirOrden(capturas, ot);

  if (!listo) {
    return (
      <Shell title="Avance de la OT">
        <Box>
          <p className="text-sm">Cargando capturas…</p>
        </Box>
      </Shell>
    );
  }

  if (!resumen) {
    return (
      <Shell title="Avance de la OT">
        <Box>
          <p className="text-sm">No hay una orden con ese folio.</p>
        </Box>
      </Shell>
    );
  }

  const { orden } = resumen;
  const activos = resumen.procesos.filter((p) => p.hechas > 0).length;

  return (
    <Shell
      title="Avance de la OT"
      actions={
        <>
          <Link to="/produccion" className="wf-btn inline-flex items-center">
            Producción
          </Link>
          <Link to="/captura" className="wf-btn wf-btn-primary inline-flex items-center">
            + Capturar piezas
          </Link>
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
            <select
              className="wf-input min-w-64"
              value={ot}
              onChange={(e) => navigate({ to: "/avance", search: { ot: e.target.value } })}
            >
              {ORDENES_AVANCE.map((o) => (
                <option key={o.ot} value={o.ot}>
                  {o.ot} · {o.cliente} · {o.pieza}
                </option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs">
            <div>
              <div className="text-muted-foreground">Cliente</div>
              <div className="font-bold">{orden.cliente}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Pieza</div>
              <div className="font-bold">{orden.pieza}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Piezas de la orden</div>
              <div className="font-bold">{orden.piezas}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Entrega</div>
              <div className="font-bold">{orden.entrega}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Procesos activos</div>
              <div className="font-bold">
                {activos} de {resumen.procesos.length}
              </div>
            </div>
          </div>
        </div>
      </Box>

      <Box title="Avance total de la orden">
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="h-4 w-full max-w-md border-2 border-border"
            role="progressbar"
            aria-label={`Avance de la orden: ${resumen.pct}%`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={resumen.pct}
          >
            <div className="h-full bg-foreground" style={{ width: `${resumen.pct}%` }} />
          </div>
          <span className="text-sm font-bold">{resumen.pct}%</span>
        </div>
        <p className="mt-2 text-sm">
          {resumen.terminadas} / {orden.piezas} piezas terminadas (proceso completo)
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          El avance lo marca el proceso más atrasado. Se actualiza con cada captura de los operadores.
        </p>
        {resumen.capturas === 0 && (
          <p className="mt-2 text-xs">
            Sin capturas todavía:{" "}
            <Link to="/captura" className="underline">
              registra la primera
            </Link>
            .
          </p>
        )}
      </Box>

      <Box title="Captura diaria por proceso">
        <div className="hidden sm:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 border-b-2 border-border bg-background p-1.5 text-left">
                    Proceso
                  </th>
                  <th className="border-b-2 border-border p-1.5 text-left">Operador</th>
                  {DIAS.map((d) => (
                    <th
                      key={d.iso}
                      title={d.iso}
                      className={`border-b-2 border-border p-1.5 text-center ${
                        d.iso === HOY ? "bg-muted" : ""
                      }`}
                    >
                      {d.etiqueta}
                    </th>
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
                    {DIAS.map((d) => (
                      <Celda key={d.iso} cantidad={p.porDia[d.iso]} fecha={d.iso} />
                    ))}
                    <td className="p-1.5 text-right font-bold">{p.hechas}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-border">
                  <th scope="row" className="sticky left-0 z-10 bg-background p-1.5 text-left">
                    Total del día
                  </th>
                  <td className="p-1.5 text-[11px] text-muted-foreground">
                    {resumen.procesos.length} procesos
                  </td>
                  {DIAS.map((d) => (
                    <td key={d.iso} className="p-1.5 text-center font-bold">
                      {esFuturo(d.iso) ? "—" : (resumen.porDia[d.iso] ?? "·")}
                    </td>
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
                <div className="h-2 flex-1 border border-border">
                  <div className="h-full bg-foreground" style={{ width: `${p.pct}%` }} />
                </div>
                <span className="font-bold">
                  {p.hechas} / {orden.piezas}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {DIAS.map((d) => (
                  <span key={d.iso} className={`wf-tag ${esFuturo(d.iso) ? "opacity-40" : ""}`}>
                    {d.etiqueta}: {esFuturo(d.iso) ? "—" : (p.porDia[d.iso] ?? "·")}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="inline-block h-2 w-2 bg-foreground" /> Piezas hechas
          </span>
          <span className="flex items-center gap-1">
            <span className="font-bold">·</span> En espera / pendiente
          </span>
          <span className="flex items-center gap-1">
            <span className="font-bold">—</span> No aplica aún
          </span>
        </div>
      </Box>
    </Shell>
  );
}
