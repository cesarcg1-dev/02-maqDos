import { createLazyFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Box, Btn, Field, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";

export const Route = createLazyFileRoute("/personal")({
  component: Personal,
});

type Estado = "PRESENTE" | "RETARDO" | "FALTA" | "VACACIONES" | "INCAPACIDAD";

type Empleado = {
  nombre: string;
  puesto: string;
  area: string;
  turno: string;
  asignacion: string;
  estado: Estado;
  antiguedad: string;
};

const empleados: Empleado[] = [
  { nombre: "M. Ríos", puesto: "Técnico CNC", area: "Producción", turno: "A", asignacion: "OKK MC-112", estado: "PRESENTE", antiguedad: "4 años" },
  { nombre: "L. Torres", puesto: "Rectificador", area: "Producción", turno: "A", asignacion: "Rectificadora J&S", estado: "PRESENTE", antiguedad: "6 años" },
  { nombre: "C. Vega", puesto: "Tornero", area: "Producción", turno: "A", asignacion: "Torno paralelo", estado: "RETARDO", antiguedad: "9 años" },
  { nombre: "P. Lara", puesto: "Mandrinador", area: "Producción", turno: "B", asignacion: "Mandrinadora TOS", estado: "PRESENTE", antiguedad: "3 años" },
  { nombre: "J. Méndez", puesto: "Operador CNC", area: "Producción", turno: "B", asignacion: "CNC Haas VF-2", estado: "FALTA", antiguedad: "1 año" },
  { nombre: "R. Gómez", puesto: "Fresador", area: "Producción", turno: "A", asignacion: "Fresadora Bridgeport", estado: "PRESENTE", antiguedad: "12 años" },
  { nombre: "E. Núñez", puesto: "Tornero CNC", area: "Producción", turno: "B", asignacion: "Torno Mazak QT-200", estado: "VACACIONES", antiguedad: "5 años" },
  { nombre: "F. Arriaga", puesto: "Soldador", area: "Producción", turno: "B", asignacion: "Área de soldadura", estado: "PRESENTE", antiguedad: "2 años" },
  { nombre: "N. Bautista", puesto: "Ayudante general", area: "Producción", turno: "B", asignacion: "Apoyo en naves", estado: "INCAPACIDAD", antiguedad: "1 año" },
  { nombre: "A. Salas", puesto: "Técnico de mantenimiento", area: "Mantenimiento", turno: "A", asignacion: "Todas las máquinas", estado: "PRESENTE", antiguedad: "7 años" },
  { nombre: "H. Pineda", puesto: "Almacenista", area: "Almacén", turno: "A", asignacion: "Almacén de material", estado: "PRESENTE", antiguedad: "4 años" },
  { nombre: "G. Serrano", puesto: "Inspector de calidad", area: "Calidad", turno: "A", asignacion: "Control dimensional", estado: "PRESENTE", antiguedad: "3 años" },
  { nombre: "I. Camacho", puesto: "Dibujante / CAM", area: "Diseño", turno: "A", asignacion: "Oficina técnica", estado: "PRESENTE", antiguedad: "6 meses" },
  { nombre: "S. Ortiz", puesto: "Administración", area: "Administración", turno: "A", asignacion: "Oficina", estado: "PRESENTE", antiguedad: "10 años" },
  { nombre: "D. Robles", puesto: "Comprador", area: "Compras", turno: "A", asignacion: "Oficina", estado: "PRESENTE", antiguedad: "2 años" },
  { nombre: "K. Domínguez", puesto: "Ejecutiva de ventas", area: "Ventas", turno: "A", asignacion: "Oficina", estado: "PRESENTE", antiguedad: "1 año" },
];

const areas = ["Todos", "Producción", "Mantenimiento", "Almacén", "Calidad", "Diseño", "Administración", "Compras", "Ventas"] as const;

const asistencia = [
  { nombre: "M. Ríos", turno: "A", entrada: "07:58", salida: "—", retardo: "—", extra: "0.0 h" },
  { nombre: "L. Torres", turno: "A", entrada: "07:55", salida: "—", retardo: "—", extra: "0.5 h" },
  { nombre: "C. Vega", turno: "A", entrada: "08:15", salida: "—", retardo: "15 min", extra: "0.0 h" },
  { nombre: "P. Lara", turno: "B", entrada: "15:02", salida: "—", retardo: "2 min", extra: "0.0 h" },
  { nombre: "J. Méndez", turno: "B", entrada: "—", salida: "—", retardo: "Falta", extra: "0.0 h" },
  { nombre: "R. Gómez", turno: "A", entrada: "07:50", salida: "—", retardo: "—", extra: "1.0 h" },
  { nombre: "A. Salas", turno: "A", entrada: "07:45", salida: "—", retardo: "—", extra: "0.5 h" },
  { nombre: "E. Núñez", turno: "B", entrada: "—", salida: "—", retardo: "Vacaciones", extra: "0.0 h" },
];

const carga = [
  { tecnico: "M. Ríos", ot: 5, horas: 38, meta: 40 },
  { tecnico: "L. Torres", ot: 4, horas: 36, meta: 40 },
  { tecnico: "C. Vega", ot: 3, horas: 41, meta: 40 },
  { tecnico: "P. Lara", ot: 2, horas: 30, meta: 40 },
  { tecnico: "R. Gómez", ot: 2, horas: 34, meta: 40 },
];

const certificaciones = [
  { curso: "Seguridad industrial (STPS)", personal: "Toda la plantilla", vence: "03/2027", estado: "🟢 Vigente" },
  { curso: "Programación CNC Haas", personal: "M. Ríos, J. Méndez", vence: "20/10/2026", estado: "🔴 Vencida" },
  { curso: "Operación de grúa viajera", personal: "A. Salas, H. Pineda", vence: "15/11/2026", estado: "🟡 Por vencer" },
  { curso: "Montacargas", personal: "H. Pineda", vence: "30/11/2026", estado: "🟡 Por vencer" },
  { curso: "Lectura de planos", personal: "I. Camacho, R. Gómez", vence: "01/2027", estado: "🟢 Vigente" },
  { curso: "Soldadura AWS D1.1", personal: "F. Arriaga", vence: "08/2027", estado: "🟢 Vigente" },
];

const movimientos = [
  { nombre: "E. Núñez", tipo: "Vacaciones", periodo: "03/11 – 09/11", dias: 6, estado: "Aprobada" },
  { nombre: "N. Bautista", tipo: "Incapacidad", periodo: "04/11 – 06/11", dias: 3, estado: "Registrada" },
  { nombre: "C. Vega", tipo: "Permiso personal", periodo: "07/11", dias: 1, estado: "Pendiente" },
  { nombre: "K. Domínguez", tipo: "Vacaciones", periodo: "24/12 – 31/12", dias: 6, estado: "Pendiente" },
];

const alertas = [
  { nivel: "🔴", texto: "Certificación vencida: Programación CNC Haas (M. Ríos, J. Méndez) desde el 20/10." },
  { nivel: "🟡", texto: "Grúa viajera y montacargas vencen este mes (A. Salas, H. Pineda)." },
  { nivel: "🔴", texto: "Falta sin justificar: J. Méndez (turno B, hoy)." },
  { nivel: "🟡", texto: "C. Vega acumula 14 h extra en la semana (límite recomendado: 9 h)." },
  { nivel: "🟢", texto: "Fin de período de prueba: I. Camacho el 15/11 — evaluar continuidad." },
];

function Ocupacion({ horas, meta }: { horas: number; meta: number }) {
  const pct = Math.round((horas / meta) * 100);
  return (
    <div className="flex items-center gap-2">
      <div className="h-3 w-24 border border-border" aria-label={`Ocupación ${pct}%`}>
        <div className="h-full bg-foreground" style={{ width: `${Math.min(pct, 100)}%` }} />
      </div>
      <span className="text-xs">{pct}%</span>
    </div>
  );
}

function Personal() {
  const [filtro, setFiltro] = useState<(typeof areas)[number]>("Todos");
  const alta = useToggle();
  const checador = useToggle();
  const incidencia = useToggle();

  const visibles = empleados.filter((e) => (filtro === "Todos" ? true : e.area === filtro));
  const fuera = empleados.filter((e) => e.estado !== "PRESENTE" && e.estado !== "RETARDO");

  return (
    <Shell
      title="Personal"
      actions={
        <>
          <Btn onClick={checador.toggle}>⏱ Registrar entrada/salida</Btn>
          <Btn onClick={incidencia.toggle}>+ Registrar incidencia</Btn>
          <Btn primary onClick={alta.toggle}>+ Nuevo empleado</Btn>
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Personal presente", "13 de 16"],
          ["Horas trabajadas hoy", "104 h"],
          ["Asistencia del mes", "96%"],
          ["Incidencias abiertas", "3"],
        ].map(([l, v]) => (
          <Box key={l}>
            <div className="text-xs uppercase">{l}</div>
            <div className="mt-2 text-3xl font-bold">{v}</div>
          </Box>
        ))}
      </div>

      <Box title={`⚠ Fuera de turno hoy (${fuera.length})`}>
        <div className="grid gap-2 md:grid-cols-3">
          {fuera.map((e) => (
            <div key={e.nombre} className="wf-box wf-alert p-2 text-xs">
              <div className="font-bold">{e.nombre}</div>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <Tag>{e.estado}</Tag>
                <span>{e.puesto}</span>
              </div>
            </div>
          ))}
        </div>
      </Box>

      <Box title="Plantilla activa (todo el taller)">
        <div className="mb-4 flex flex-wrap gap-2">
          {areas.map((a) => (
            <Btn key={a} primary={filtro === a} onClick={() => setFiltro(a)}>
              {a}
            </Btn>
          ))}
        </div>
        <Table
          cols={["Empleado", "Puesto", "Área", "Turno", "Asignación", "Antigüedad", "Hoy"]}
          rows={visibles.map((e) => [
            e.nombre,
            e.puesto,
            e.area,
            e.turno,
            e.asignacion,
            e.antiguedad,
            <Tag key="st">{e.estado}</Tag>,
          ])}
        />
      </Box>

      <Box title="Asistencia del día">
        <Table
          cols={["Empleado", "Turno", "Entrada", "Salida", "Retardo", "Horas extra"]}
          rows={asistencia.map((a) => [a.nombre, a.turno, a.entrada, a.salida, a.retardo, a.extra])}
        />
      </Box>

      <Box title="Carga y horas por técnico (semana en curso)">
        <Table
          cols={["Técnico", "OT asignadas", "Horas registradas", "Meta", "Ocupación"]}
          rows={carga.map((c) => [
            c.tecnico,
            String(c.ot),
            `${c.horas} h`,
            `${c.meta} h`,
            <Ocupacion key="oc" horas={c.horas} meta={c.meta} />,
          ])}
        />
      </Box>

      <Box title="Capacitación y certificaciones">
        <Table
          cols={["Curso / certificado", "Personal", "Vence", "Estado"]}
          rows={certificaciones.map((c) => [c.curso, c.personal, c.vence, <Tag key="e">{c.estado}</Tag>])}
        />
      </Box>

      <Box title="Vacaciones, permisos e incidencias">
        <Table
          cols={["Empleado", "Tipo", "Período", "Días", "Estado"]}
          rows={movimientos.map((m) => [m.nombre, m.tipo, m.periodo, String(m.dias), <Tag key="e">{m.estado}</Tag>])}
        />
        <p className="mt-3 text-xs text-muted-foreground">
          Días disponibles del año: 4 empleados con 6 días o menos — revisar antes de aprobar diciembre.
        </p>
      </Box>

      <Box title="⚠ Alertas de personal">
        <ul className="divide-y divide-dashed divide-border border-y border-dashed border-border">
          {alertas.map((a, i) => (
            <li key={i} className="flex items-start gap-2 py-2 text-sm">
              <span aria-hidden="true">{a.nivel}</span>
              <span>{a.texto}</span>
            </li>
          ))}
        </ul>
      </Box>

      <FormPanel title="Alta de empleado" open={alta.open} onClose={alta.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Nombre completo" />
          <Field label="Puesto" />
          <Field label="Área" options={["Producción", "Mantenimiento", "Almacén", "Calidad", "Diseño", "Administración", "Compras", "Ventas"]} />
          <Field label="Turno" options={["A (07:00 – 15:00)", "B (15:00 – 23:00)", "Mixto"]} />
          <Field label="Fecha de ingreso" type="date" />
          <Field label="Tipo de contrato" options={["Planta", "Eventual", "Por obra", "Prácticas"]} />
          <Field label="Teléfono" />
          <Field label="Contacto de emergencia" />
        </div>
        <div className="mt-3">
          <Field label="Observaciones" area />
        </div>
      </FormPanel>

      <FormPanel title="Registrar entrada / salida" open={checador.open} onClose={checador.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Empleado" options={empleados.map((e) => e.nombre)} />
          <Field label="Movimiento" options={["Entrada", "Salida a comer", "Regreso de comer", "Salida"]} />
          <Field label="Hora" type="time" />
          <Field label="Registrado por" options={["Supervisor de turno", "Administración", "Autoservicio (tablet)"]} />
        </div>
        <div className="mt-3">
          <Field label="Nota (opcional)" area />
        </div>
      </FormPanel>

      <FormPanel title="Registrar incidencia" open={incidencia.open} onClose={incidencia.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Empleado" options={empleados.map((e) => e.nombre)} />
          <Field label="Tipo" options={["Falta", "Retardo", "Permiso", "Vacaciones", "Incapacidad", "Accidente"]} />
          <Field label="Fecha de inicio" type="date" />
          <Field label="Fecha de fin" type="date" />
          <Field label="¿Requiere comprobante?" options={["Sí", "No"]} />
          <Field label="Autoriza" options={["Administración", "Jefe de taller", "Dueño"]} />
        </div>
        <div className="mt-3">
          <Field label="Notas" area />
        </div>
      </FormPanel>
    </Shell>
  );
}
