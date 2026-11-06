import { createFileRoute } from "@tanstack/react-router";
import { Box, Btn, Field, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";

export const Route = createFileRoute("/cotizaciones")({
  head: () => ({
    meta: [
      { title: "Cotizaciones · CRM del Taller" },
      { name: "description", content: "Wireframe del panel de cotizaciones y formulario de alta." },
      { property: "og:title", content: "Cotizaciones · CRM del Taller" },
      { property: "og:description", content: "Panel de cotizaciones: borrador, enviada, aceptada y rechazada." },
    ],
  }),
  component: Cotizaciones,
});

function Cotizaciones() {
  const alta = useToggle();
  return (
    <Shell title="Panel de Cotizaciones" actions={<Btn primary onClick={alta.toggle}>+ Nueva cotización</Btn>}>
      <div className="grid gap-4 md:grid-cols-4">
        {[["Borrador", 4], ["Enviada", 5], ["Aceptada", 12], ["Rechazada", 2]].map(([s, n]) => (
          <Box key={s}><div className="text-xs uppercase">{s}</div><div className="text-3xl font-bold">{n}</div></Box>
        ))}
      </div>
      <Box>
        <div className="mb-4 flex gap-2">
          {["Todas", "Borrador", "Enviada", "Aceptada", "Rechazada"].map((t, i) => <Btn key={t} primary={i === 0}>{t}</Btn>)}
        </div>
        <Table
          cols={["Folio", "Cliente", "Concepto", "Monto", "Fecha", "Estado", ""]}
          rows={[
            ["COT-221", "Aceros del Norte", "Flechas Ø50", "$____", "01/11", <Tag>Enviada</Tag>],
            ["COT-222", "Minera Sol", "Bujes bronce", "$____", "02/11", <Tag>Borrador</Tag>],
            ["COT-219", "Plásticos MX", "Guías Turcite B", "$____", "28/10", <Tag>Aceptada</Tag>],
            ["COT-215", "Automotriz Bajío", "Herramental", "$____", "20/10", <Tag>Rechazada</Tag>],
          ].map((r) => [...r, <Btn>Abrir</Btn>])}
        />
      </Box>

      <FormPanel title="Alta de cotización" open={alta.open} onClose={alta.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Cliente" options={["Seleccionar...", "Aceros del Norte", "Minera Sol"]} />
          <Field label="Contacto" />
          <Field label="Descripción del trabajo" area />
          <Field label="Cantidad de piezas" type="number" />
        </div>
        <h3 className="mt-5 mb-2 text-sm font-bold">Estimación</h3>
        <div className="grid gap-3 md:grid-cols-3">
          <Field label="Horas de diseño" type="number" />
          <Field label="Horas de maquinado (est.)" type="number" />
          <Field label="Costo por hora" type="number" />
        </div>
        <h3 className="mt-5 mb-2 text-sm font-bold">Material necesario</h3>
        <Table cols={["Material", "Cantidad", "Unidad", "Costo"]} rows={[["[ seleccionar ]", "__", "kg", "$__"], ["+ agregar material", "", "", ""]]} />
        <h3 className="mt-5 mb-2 text-sm font-bold">¿Requiere apoyo del cliente?</h3>
        <div className="flex flex-wrap gap-4 text-sm">
          {["Grúa", "Extensiones eléctricas en planta", "Montacargas", "Acceso a planta / permisos"].map((o) => (
            <label key={o} className="flex items-center gap-2"><input type="checkbox" /> {o}</label>
          ))}
        </div>
        <div className="mt-3"><Field label="Notas de apoyo" area /></div>
        <div className="wf-placeholder mt-4 p-3 text-right text-sm font-bold">TOTAL ESTIMADO: $ ________</div>
      </FormPanel>
    </Shell>
  );
}
