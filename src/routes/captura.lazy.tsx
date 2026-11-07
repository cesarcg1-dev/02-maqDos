import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Box, Shell, Table } from "@/components/wf";
import { useAvance } from "@/hooks/use-avance";
import {
  HOY,
  ORDENES_AVANCE,
  fechaCorta,
  ordenPorOt,
  resumirOrden,
  type Proceso,
} from "@/lib/avance";

export const Route = createLazyFileRoute("/captura")({
  component: Captura,
});

function Captura() {
  const { capturas, listo, agregar, borrar, reiniciar } = useAvance();
  const [ot, setOt] = useState(ORDENES_AVANCE[0]?.ot ?? "");
  const [proceso, setProceso] = useState<Proceso>(ORDENES_AVANCE[0]?.operaciones[0]?.proceso ?? "Corte");
  const [fecha, setFecha] = useState(HOY);
  const [buenas, setBuenas] = useState("");
  const [rechazadas, setRechazadas] = useState("0");
  const [horas, setHoras] = useState("8");
  const [nota, setNota] = useState("");
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const orden = ordenPorOt(ot);
  const operacion = orden?.operaciones.find((o) => o.proceso === proceso) ?? orden?.operaciones[0];

  if (!listo || !orden || !operacion) {
    return (
      <Shell title="Capturar piezas">
        <Box>
          <p className="text-sm">Cargando capturas…</p>
        </Box>
      </Shell>
    );
  }

  const resumen = resumirOrden(capturas, ot);
  const recientes = capturas
    .filter((c) => c.ot === ot)
    .slice()
    .sort((a, b) => `${b.fecha} ${b.hora}`.localeCompare(`${a.fecha} ${a.hora}`))
    .slice(0, 10);

  function guardar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const piezas = Number(buenas);
    if (!orden) return;
    const op = orden.operaciones.find((o) => o.proceso === proceso) ?? orden.operaciones[0];

    if (!fecha) {
      setError("Elige la fecha del trabajo.");
      return;
    }
    if (!Number.isFinite(piezas) || piezas <= 0) {
      setError("Escribe cuántas piezas buenas hiciste.");
      return;
    }
    if (!op) {
      setError("Elige un proceso de la orden.");
      return;
    }

    agregar({
      ot,
      proceso: op.proceso,
      operador: op.operador,
      fecha,
      buenas: Math.floor(piezas),
      rechazadas: Math.max(0, Math.floor(Number(rechazadas) || 0)),
      horas: Math.max(0, Number(horas) || 0),
      nota: nota.trim(),
    });

    setBuenas("");
    setRechazadas("0");
    setNota("");
    setError("");
    setAviso(`Guardado: ${Math.floor(piezas)} piezas de ${op.proceso} (${fechaCorta(fecha)}).`);
  }

  return (
    <Shell
      title="Capturar piezas"
      actions={
        <>
          <button
            className="wf-btn"
            onClick={() => {
              if (window.confirm("¿Restaurar las capturas de la demo? Se perderán las que hayas registrado.")) {
                reiniciar();
                setAviso("Capturas de la demo restauradas.");
              }
            }}
          >
            Reiniciar demo
          </button>
          <Link to="/avance" search={{ ot }} className="wf-btn wf-btn-primary inline-flex items-center">
            Ver avance de la OT
          </Link>
        </>
      }
    >
      <Box title="Nueva captura">
        <form onSubmit={guardar} className="grid gap-3 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Orden de trabajo</span>
            <select
              className="wf-input"
              value={ot}
              onChange={(e) => {
                const nueva = e.target.value;
                setOt(nueva);
                const siguiente = ordenPorOt(nueva)?.operaciones[0]?.proceso;
                if (siguiente) setProceso(siguiente);
                setAviso("");
                setError("");
              }}
            >
              {ORDENES_AVANCE.map((o) => (
                <option key={o.ot} value={o.ot}>
                  {o.ot} · {o.cliente} · {o.pieza}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Proceso</span>
            <select
              className="wf-input"
              value={proceso}
              onChange={(e) => setProceso(e.target.value as Proceso)}
            >
              {orden.operaciones.map((o) => (
                <option key={o.proceso} value={o.proceso}>
                  {o.proceso} · {o.maquina}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Operador asignado</span>
            <div className="wf-box p-2 text-sm font-bold">{operacion.operador}</div>
          </div>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Fecha del trabajo</span>
            <input
              type="date"
              className="wf-input"
              value={fecha}
              max={HOY}
              onChange={(e) => setFecha(e.target.value)}
            />
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Piezas buenas</span>
            <input
              type="number"
              min={0}
              inputMode="numeric"
              className="wf-input"
              placeholder="0"
              value={buenas}
              onChange={(e) => setBuenas(e.target.value)}
            />
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Piezas rechazadas</span>
            <input
              type="number"
              min={0}
              inputMode="numeric"
              className="wf-input"
              value={rechazadas}
              onChange={(e) => setRechazadas(e.target.value)}
            />
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-bold">Horas trabajadas</span>
            <input
              type="number"
              min={0}
              step={0.5}
              inputMode="decimal"
              className="wf-input"
              value={horas}
              onChange={(e) => setHoras(e.target.value)}
            />
          </label>

          <label className="flex flex-col gap-1 text-xs md:col-span-2">
            <span className="font-bold">Nota (opcional)</span>
            <textarea
              className="wf-input h-16"
              placeholder="Ej. herramienta nueva, pieza rechazada por medida…"
              value={nota}
              onChange={(e) => setNota(e.target.value)}
            />
          </label>

          {error && (
            <p role="alert" className="text-xs font-bold md:col-span-2">
              ⚠ {error}
            </p>
          )}
          {aviso && (
            <p aria-live="polite" className="text-xs md:col-span-2">
              ✓ {aviso}
            </p>
          )}

          <div className="flex justify-end gap-2 md:col-span-2">
            <button type="submit" className="wf-btn wf-btn-primary">
              Guardar captura
            </button>
          </div>
        </form>
      </Box>

      <div className="grid gap-4 lg:grid-cols-2">
        <Box title={`Cómo va la orden ${orden.ot}`}>
          <div className="space-y-2">
            {resumen?.procesos.map((p) => (
              <div key={p.proceso} className="text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold">{p.proceso}</span>
                  <span>
                    {p.hechas} / {orden.piezas} ({p.pct}%)
                  </span>
                </div>
                <div className="mt-1 h-2 border border-border">
                  <div className="h-full bg-foreground" style={{ width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Avance total: {resumen?.terminadas ?? 0} / {orden.piezas} piezas terminadas ({resumen?.pct ?? 0}%).
          </p>
        </Box>

        <Box title="Cómo funciona">
          <ol className="list-decimal space-y-2 pl-4 text-xs">
            <li>El operador elige la OT y su proceso, y captura las piezas del día.</li>
            <li>La captura se suma al proceso y actualiza el avance de la orden.</li>
            <li>
              El gerente y el dueño ven el resultado en{" "}
              <Link to="/avance" search={{ ot }} className="underline">
                Avance de la OT
              </Link>
              .
            </li>
            <li>Si un proceso se atrasa, el avance total lo refleja: manda el proceso más lento.</li>
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">
            Demo sin backend: las capturas se guardan solo en este navegador.
          </p>
        </Box>
      </div>

      <Box title={`Últimas capturas de ${orden.ot}`}>
        {recientes.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Todavía no hay capturas de esta orden. Registra la primera arriba.
          </p>
        ) : (
          <Table
            cols={["Fecha", "Proceso", "Operador", "Buenas", "Rech.", "Horas", "Hora", ""]}
            rows={recientes.map((c) => [
              fechaCorta(c.fecha),
              c.proceso,
              c.operador,
              String(c.buenas),
              String(c.rechazadas),
              `${c.horas} h`,
              c.hora,
              <button key="b" onClick={() => borrar(c.id)} className="wf-btn">
                Borrar
              </button>,
            ])}
          />
        )}
      </Box>
    </Shell>
  );
}
