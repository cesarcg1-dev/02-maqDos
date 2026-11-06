import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Box, Btn, Field, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";

export const Route = createFileRoute("/maquinaria")({
  head: () => ({
    meta: [
      { title: "Maquinaria y Activos · Taller" },
      {
        name: "description",
        content:
          "Wireframe del módulo de maquinaria: catálogo de equipos convencionales y CNC, hoja de vida por máquina y planes de mantenimiento preventivo.",
      },
      { property: "og:title", content: "Maquinaria y Activos · Taller" },
      {
        property: "og:description",
        content: "Catálogo de equipos, historial cronológico y mantenimiento preventivo del taller.",
      },
    ],
  }),
  component: Maquinaria,
});

type EstadoEquipo = "OPERATIVA" | "PARADA" | "MANTENIMIENTO";
type Equipo = {
  nombre: string;
  tipo: string;
  anio: number;
  ubicacion: string;
  estado: EstadoEquipo;
  nota?: string;
};

const equipos: Equipo[] = [
  { nombre: "CNC Haas VF-2", tipo: "Centros CNC", anio: 2015, ubicacion: "Nave A", estado: "PARADA", nota: "Alarma de eje Z desde 08:30" },
  { nombre: "Torno Mazak QT-200", tipo: "Centros CNC", anio: 2018, ubicacion: "Nave A", estado: "MANTENIMIENTO", nota: "Preventivo programado 07:00" },
  { nombre: "Centro horizontal OKK MC-112", tipo: "Centros CNC", anio: 2020, ubicacion: "Nave B", estado: "OPERATIVA" },
  { nombre: "Fresadora Bridgeport Serie 1", tipo: "Fresadoras", anio: 1998, ubicacion: "Nave A", estado: "PARADA", nota: "Sin operador asignado" },
  { nombre: "Torno paralelo 16\" × 120\"", tipo: "Tornos convencionales", anio: 1995, ubicacion: "Nave B", estado: "OPERATIVA" },
  { nombre: "Mandrinadora horizontal TOS Varnsdorf", tipo: "Mandrinadoras", anio: 2003, ubicacion: "Nave B", estado: "OPERATIVA" },
  { nombre: "Rectificadora plana Jones & Shipman", tipo: "Rectificadoras", anio: 2011, ubicacion: "Nave A", estado: "OPERATIVA" },
];

const categorias = ["Todos", "Tornos convencionales", "Fresadoras", "Centros CNC", "Mandrinadoras", "Rectificadoras"] as const;

type EventoHoja = {
  fecha: string;
  tipo: "Solicitud" | "Cotización" | "Trabajo";
  detalle: string;
  meta?: string;
  estado?: string;
};

const hojasDeVida: Record<string, EventoHoja[]> = {
  "CNC Haas VF-2": [
    { fecha: "08/05/2026", tipo: "Solicitud", detalle: "Ruido excesivo en husillo a altas rpm.", meta: "Operador: R. Gómez", estado: "Atendida" },
    { fecha: "12/05/2026", tipo: "Cotización", detalle: "Reparación de husillo: rodamientos y balanceo — $85,000 + IVA (taller externo HORME).", estado: "Aceptada" },
    { fecha: "30/05/2026", tipo: "Trabajo", detalle: "Sustitución de rodamientos y balanceo de husillo completado.", meta: "18 h · Taller externo HORME", estado: "Completado" },
    { fecha: "02/11/2026", tipo: "Solicitud", detalle: "Paro total: alarma de eje Z.", meta: "Reportada 08:30", estado: "En evaluación" },
  ],
  "Torno Mazak QT-200": [
    { fecha: "20/10/2026", tipo: "Solicitud", detalle: "Mantenimiento preventivo programado a las 600 h de trabajo.", estado: "Atendida" },
    { fecha: "25/10/2026", tipo: "Trabajo", detalle: "Preventivo: lubricación, alineación con reloj comparador y cambio de filtros.", meta: "En proceso · Mantenimiento interno", estado: "En proceso" },
  ],
  "Fresadora Bridgeport Serie 1": [
    { fecha: "10/10/2026", tipo: "Solicitud", detalle: "Paro administrativo: sin operador asignado a la máquina.", estado: "Pendiente" },
  ],
};

const planes = [
  { proxima: "05/11/2026", maquina: "Mandrinadora TOS", tarea: "Verificación de nivelación y escuadra", frecuencia: "Trimestral", responsable: "Mantenimiento interno", estado: "VENCIDA" },
  { proxima: "07/11/2026", maquina: "CNC Haas VF-2", tarea: "Revisión general eje Z (diagnóstico)", frecuencia: "Única", responsable: "Taller externo HORME", estado: "Pendiente" },
  { proxima: "08/11/2026", maquina: "Torno Mazak QT-200", tarea: "Preventivo 600 h: lubricación y filtros", frecuencia: "Cada 600 h", responsable: "Mantenimiento interno", estado: "En proceso" },
  { proxima: "15/11/2026", maquina: "Rectificadora Jones & Shipman", tarea: "Cambio de banda magnética", frecuencia: "Semestral", responsable: "Mantenimiento interno", estado: "Pendiente" },
  { proxima: "20/11/2026", maquina: "Fresadora Bridgeport Serie 1", tarea: "Ajuste de gibs y fuelles", frecuencia: "Mensual", responsable: "Mantenimiento interno", estado: "Pendiente" },
  { proxima: "01/12/2026", maquina: "Centro OKK MC-112", tarea: "Cambio de aceite de husillo", frecuencia: "Cada 2,000 h", responsable: "Proveedor OKK", estado: "Pendiente" },
];

function Maquinaria() {
  const [filtro, setFiltro] = useState<(typeof categorias)[number]>("Todos");
  const [sel, setSel] = useState<Equipo>(equipos[0]!);
  const alta = useToggle();
  const programar = useToggle();

  const visibles = equipos.filter((e) => (filtro === "Todos" ? true : e.tipo === filtro));
  const fuera = equipos.filter((e) => e.estado !== "OPERATIVA");
  const hoja = hojasDeVida[sel.nombre] ?? [];

  return (
    <Shell
      title="Maquinaria y Activos"
      actions={
        <>
          <Btn onClick={programar.toggle}>+ Programar mantenimiento</Btn>
          <Btn primary onClick={alta.toggle}>+ Nuevo equipo</Btn>
        </>
      }
    >
      <Box title={`⚠ Fuera de servicio (${fuera.length})`}>
        <div className="grid gap-2 md:grid-cols-3">
          {fuera.map((e) => (
            <div key={e.nombre} className="wf-box wf-alert p-2 text-xs">
              <div className="font-bold">{e.nombre}</div>
              <div className="mt-1 flex items-center gap-2"><Tag>{e.estado}</Tag><span>{e.nota}</span></div>
            </div>
          ))}
        </div>
      </Box>

      <Box title="Catálogo de Equipos (convencional y CNC)">
        <div className="mb-4 flex flex-wrap gap-2">
          {categorias.map((c) => (
            <Btn key={c} primary={filtro === c} onClick={() => setFiltro(c)}>{c}</Btn>
          ))}
        </div>
        <Table
          cols={["Equipo", "Tipo", "Año", "Ubicación", "Estado", ""]}
          rows={visibles.map((e) => [
            e.nombre,
            e.tipo,
            String(e.anio),
            e.ubicacion,
            <Tag key="st">{e.estado}</Tag>,
            <Btn key="hoja" onClick={() => setSel(e)}>Ver hoja de vida</Btn>,
          ])}
        />
      </Box>

      <Box title={`Hoja de vida — ${sel.nombre}`}>
        <p className="mb-4 text-xs text-muted-foreground">
          Flujo típico: Solicitud ➡️ Cotización ➡️ Trabajos de mantenimiento ejecutados por máquina.
        </p>
        {hoja.length === 0 ? (
          <div className="wf-placeholder p-3 text-center text-xs">Sin registros para {sel.nombre} todavía.</div>
        ) : (
          <ol>
            {hoja.map((h, i) => (
              <li key={`${h.fecha}-${i}`} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className="mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-foreground bg-background" />
                  {i < hoja.length - 1 && <span className="w-0 flex-1 border-l-2 border-dashed border-border" />}
                </div>
                <div className="pb-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold">{h.fecha}</span>
                    <Tag>{h.tipo}</Tag>
                    {h.estado && <Tag>{h.estado}</Tag>}
                  </div>
                  <p className="mt-1 text-sm">{h.detalle}</p>
                  {h.meta && <p className="mt-1 text-xs text-muted-foreground">{h.meta}</p>}
                </div>
              </li>
            ))}
          </ol>
        )}
      </Box>

      <Box title="Planes de Mantenimiento Preventivo">
        <p className="mb-3 text-xs text-muted-foreground">Tareas programadas para evitar paros de línea. Ordenadas por próxima fecha.</p>
        <Table
          cols={["Próxima", "Máquina", "Tarea", "Frecuencia", "Responsable", "Estado"]}
          rows={planes.map((p) => [p.proxima, p.maquina, p.tarea, p.frecuencia, p.responsable, <Tag key="e">{p.estado}</Tag>])}
        />
      </Box>

      <FormPanel title="Alta de equipo" open={alta.open} onClose={alta.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Equipo (nombre)" />
          <Field label="Tipo" options={["Tornos convencionales", "Fresadoras", "Centros CNC", "Mandrinadoras", "Rectificadoras"]} />
          <Field label="Año" type="number" />
          <Field label="Ubicación" options={["Nave A", "Nave B", "Exterior"]} />
          <Field label="Horas actuales" type="number" />
          <Field label="Proveedor de servicio (opcional)" />
        </div>
      </FormPanel>

      <FormPanel title="Programar mantenimiento preventivo" open={programar.open} onClose={programar.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Máquina" options={equipos.map((e) => e.nombre)} />
          <Field label="Tarea" />
          <Field label="Frecuencia" options={["Única", "Semanal", "Mensual", "Cada 600 h", "Trimestral", "Semestral", "Anual"]} />
          <Field label="Próxima fecha" type="date" />
          <Field label="Responsable" options={["Mantenimiento interno", "Taller externo HORME", "Proveedor"]} />
        </div>
      </FormPanel>
    </Shell>
  );
}
