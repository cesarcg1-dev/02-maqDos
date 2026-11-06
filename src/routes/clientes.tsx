import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Box, Btn, Field, FormPanel, Shell, Table, Tag, useToggle } from "@/components/wf";

export const Route = createFileRoute("/clientes")({
  head: () => ({
    meta: [
      { title: "Clientes y Contactos · CRM del Taller" },
      { name: "description", content: "Wireframe del catálogo de clientes, contactos y oportunidades." },
      { property: "og:title", content: "Clientes y Contactos · CRM del Taller" },
      { property: "og:description", content: "Catálogo de empresas, contactos y oportunidades de negocio." },
    ],
  }),
  component: Clientes,
});

const clientes = ["Aceros del Norte", "Plásticos MX", "Minera Sol", "Automotriz Bajío"];

function Clientes() {
  const alta = useToggle();
  const [hist, setHist] = useState<string | null>(null);
  return (
    <Shell title="Clientes y Contactos" actions={<Btn primary onClick={alta.toggle}>+ Nuevo cliente</Btn>}>
      <Box>
        <div className="mb-4 flex gap-2">
          <input className="wf-input flex-1" placeholder="🔍 Buscar empresa o contacto..." />
          <select className="wf-input"><option>Todas las oportunidades</option></select>
        </div>
        <Table
          cols={["Empresa", "Contacto directo", "Teléfono / Email", "Oportunidades", ""]}
          rows={clientes.map((c, i) => [
            c,
            ["Ing. López", "Lic. Ruiz", "Ing. Pérez", "Sra. Díaz"][i],
            "___-___ / ____@____",
            <Tag>{i + 1} abiertas</Tag>,
            <Btn onClick={() => setHist(c)}>Ver historial</Btn>,
          ])}
        />
      </Box>

      <Box title="Oportunidades de negocio">
        <div className="grid gap-3 md:grid-cols-3">
          {["Prospecto", "Negociación", "Ganada"].map((s) => (
            <div key={s} className="wf-placeholder p-3">
              <div className="mb-2 text-xs font-bold">{s}</div>
              <div className="wf-box mb-2 p-2 text-xs">Empresa X · $___</div>
              <div className="wf-box p-2 text-xs">Empresa Y · $___</div>
            </div>
          ))}
        </div>
      </Box>

      <FormPanel title="Alta de cliente" open={alta.open} onClose={alta.toggle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Razón social" />
          <Field label="RFC" />
          <Field label="Contacto principal" />
          <Field label="Puesto" />
          <Field label="Teléfono" />
          <Field label="Email" type="email" />
        </div>
      </FormPanel>

      <FormPanel title={`Historial de trabajos — ${hist ?? ""}`} open={!!hist} onClose={() => setHist(null)}>
        <Table
          cols={["OT", "Fecha", "Descripción", "Monto", "Estado"]}
          rows={[
            ["OT-0981", "12/08", "Flechas Ø40 x10", "$____", <Tag>Terminado</Tag>],
            ["OT-1010", "03/10", "Placas aluminio", "$____", <Tag>Terminado</Tag>],
            ["OT-1042", "01/11", "Flecha Ø50", "$____", <Tag>En proceso</Tag>],
          ]}
        />
      </FormPanel>
    </Shell>
  );
}
