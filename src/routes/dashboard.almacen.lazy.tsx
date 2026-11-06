import { createLazyFileRoute } from "@tanstack/react-router";
import { Box, Btn, Field, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";

export const Route = createLazyFileRoute("/dashboard/almacen")({
  component: DashboardAlmacen,
});

const criticos = [
  { material: "Turcite B lámina", stock: "1", minimo: "2", unidad: "pz" },
  { material: "Acero 1018 placa 1/2\"", stock: "3", minimo: "5", unidad: "pz" },
  { material: "Inserto PCD", stock: "2", minimo: "4", unidad: "pz" },
  { material: "Tornillo Allen M8x25", stock: "40", minimo: "100", unidad: "pz" },
];

const solicitudes = [
  { ot: "OT-1042", material: "Acero 4140 Ø2\"", cantidad: "6 m", estado: "Por surtir" },
  { ot: "OT-1043", material: "Turcite B lámina", cantidad: "2 pz", estado: "Sin stock" },
  { ot: "OT-1045", material: "Acero 1018 placa 1/2\"", cantidad: "2 pz", estado: "Surtido" },
  { ot: "OT-1047", material: "Aluminio 6061 barra", cantidad: "3 m", estado: "Por surtir" },
  { ot: "OT-1050", material: "Inserto CBN", cantidad: "4 pz", estado: "Por autorizar" },
];

const movimientos = [
  { hora: "07:20", tipo: "Entrada", material: "Aluminio 6061 barra", cantidad: "12 m", ref: "Proveedor Aceros MX" },
  { hora: "08:05", tipo: "Salida", material: "Acero 4140 Ø2\"", cantidad: "6 m", ref: "OT-1042" },
  { hora: "09:40", tipo: "Salida", material: "Inserto CBN", cantidad: "2 pz", ref: "OT-1042" },
  { hora: "11:15", tipo: "Entrada", material: "Tornillo Allen M8x25", cantidad: "200 pz", ref: "Ferretería Central" },
  { hora: "13:10", tipo: "Salida", material: "Acero 1018 placa 1/2\"", cantidad: "2 pz", ref: "OT-1045" },
];

const reservado = [
  { ot: "OT-1043", material: "Turcite B lámina", cantidad: "2 pz", desde: "01/11" },
  { ot: "OT-1045", material: "Acero 1018 placa 1/2\"", cantidad: "2 pz", desde: "03/11" },
  { ot: "OT-1047", material: "Aluminio 6061 barra", cantidad: "3 m", desde: "04/11" },
];

const compras = [
  { proveedor: "Taller externo HORME", material: "Inserto PCD", cantidad: "10 pz", llegada: "09/11", estado: "En tránsito" },
  { proveedor: "Aceros del Norte", material: "Acero 1018 placa 1/2\"", cantidad: "6 pz", llegada: "12/11", estado: "Por aprobar" },
  { proveedor: "Ferretería Central", material: "Tornillo Allen M8x25", cantidad: "200 pz", llegada: "08/11", estado: "Confirmada" },
];

function DashboardAlmacen() {
  const entrada = useToggle();
  const salida = useToggle();
  const compra = useToggle();

  return (
    <Shell
      title="Mi dashboard"
      actions={
        <>
          <Btn onClick={salida.toggle}>− Registrar salida</Btn>
          <Btn onClick={compra.toggle}>+ Compra</Btn>
          <Btn primary onClick={entrada.toggle}>+ Registrar entrada</Btn>
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Material bajo mínimo", "4"],
          ["Solicitudes pendientes", "5"],
          ["Entradas hoy", "3"],
          ["Salidas hoy", "7"],
        ].map(([l, v]) => (
          <Box key={l}>
            <div className="text-xs uppercase">{l}</div>
            <div className="mt-2 text-3xl font-bold">{v}</div>
          </Box>
        ))}
      </div>

      <Box title="⚠ Stock crítico">
        <div className="grid gap-2 md:grid-cols-4">
          {criticos.map((c) => (
            <div key={c.material} className="wf-box wf-alert p-2 text-xs">
              <div className="font-bold">{c.material}</div>
              <div className="mt-1">
                Stock {c.stock} / mínimo {c.minimo} {c.unidad}
              </div>
            </div>
          ))}
        </div>
      </Box>

      <Box title="Solicitudes de material por OT">
        <Table
          cols={["OT", "Material", "Cantidad", "Estado"]}
          rows={solicitudes.map((s) => [s.ot, s.material, s.cantidad, <Tag key="e">{s.estado}</Tag>])}
        />
      </Box>

      <div className="grid gap-4 lg:grid-cols-5">
        <Box title="Movimientos de hoy" className="lg:col-span-3">
          <Table
            cols={["Hora", "Tipo", "Material", "Cantidad", "Referencia"]}
            rows={movimientos.map((m) => [m.hora, <Tag key="t">{m.tipo}</Tag>, m.material, m.cantidad, m.ref])}
          />
        </Box>
        <Box title="Material reservado por OT" className="lg:col-span-2">
          <Table
            cols={["OT", "Material", "Cant.", "Desde"]}
            rows={reservado.map((r) => [r.ot, r.material, r.cantidad, r.desde])}
          />
        </Box>
      </div>

      <Box title="Órdenes de compra pendientes">
        <Table
          cols={["Proveedor", "Material", "Cantidad", "Llegada", "Estado"]}
          rows={compras.map((c) => [c.proveedor, c.material, c.cantidad, c.llegada, <Tag key="e">{c.estado}</Tag>])}
        />
      </Box>

      <FormPanel title="Registrar entrada de material" open={entrada.open} onClose={entrada.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Material" />
          <Field label="Cantidad" type="number" />
          <Field label="Unidad" options={["m", "kg", "pz"]} />
          <Field label="Proveedor" />
          <Field label="Fecha" type="date" />
          <Field label="Recibió" options={["H. Pineda", "Otro almacenista"]} />
        </div>
        <div className="mt-3">
          <Field label="Observaciones (remisión, factura...)" area />
        </div>
      </FormPanel>

      <FormPanel title="Registrar salida de material" open={salida.open} onClose={salida.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Material" options={["Acero 4140 Ø2\"", "Acero 1018 placa 1/2\"", "Aluminio 6061 barra", "Turcite B lámina"]} />
          <Field label="Cantidad" type="number" />
          <Field label="Unidad" options={["m", "kg", "pz"]} />
          <Field label="OT destino" options={["OT-1042", "OT-1043", "OT-1045", "OT-1047"]} />
          <Field label="Quién retira" options={["M. Ríos", "L. Torres", "C. Vega", "P. Lara"]} />
          <Field label="Hora" type="time" />
        </div>
        <div className="mt-3">
          <Field label="Notas" area />
        </div>
      </FormPanel>

      <FormPanel title="Solicitud de compra" open={compra.open} onClose={compra.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Proveedor" />
          <Field label="Material" />
          <Field label="Cantidad" type="number" />
          <Field label="Unidad" options={["m", "kg", "pz"]} />
          <Field label="Fecha requerida" type="date" />
          <Field label="Prioridad" options={["Normal", "Urgente"]} />
        </div>
        <div className="mt-3">
          <Field label="Justificación" area />
        </div>
      </FormPanel>
    </Shell>
  );
}
