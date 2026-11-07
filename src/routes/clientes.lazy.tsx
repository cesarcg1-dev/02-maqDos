import { createLazyFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Box, Btn, FormPanel, Shell, Table, useToggle } from "@/components/wf";
import { dbInsert } from "@/lib/db";
import { insforge } from "@/lib/insforge";
import { useClientes, type ClienteConContacto } from "@/hooks/use-clientes";

export const Route = createLazyFileRoute("/clientes")({
  component: Clientes,
});

function Clientes() {
  const alta = useToggle();
  const { data, cargando, error, recargar } = useClientes();
  const [hist, setHist] = useState<ClienteConContacto | null>(null);

  return (
    <Shell title="Clientes y Contactos" actions={<Btn primary onClick={alta.toggle}>+ Nuevo cliente</Btn>}>
      <Box>
        {cargando && <p className="text-xs text-muted-foreground">Cargando clientes…</p>}
        {error && <p className="text-xs text-red-600">{error}</p>}
        {!cargando && !error && (
          <Table
            cols={["Máscara", "Empresa", "Contacto directo", "Teléfono / Email", ""]}
            rows={data.map((c) => [
              c.mascara,
              c.razon_social,
              c.contacto?.nombre ?? "—",
              c.contacto ? `${c.contacto.telefono ?? ""} / ${c.contacto.email ?? ""}` : "—",
              <Btn key="hist" onClick={() => setHist(c)}>Ver historial</Btn>,
            ])}
          />
        )}
      </Box>

      <Box title="Oportunidades de negocio">
        <div className="grid gap-3 md:grid-cols-3">
          {["Prospecto", "Negociación", "Ganada"].map((s) => (
            <div key={s} className="wf-placeholder p-3">
              <div className="mb-2 text-xs font-bold">{s}</div>
              <div className="wf-box p-2 text-xs text-muted-foreground">Sin datos todavía</div>
            </div>
          ))}
        </div>
      </Box>

      <FormPanel title="Alta de cliente" open={alta.open} onClose={alta.toggle} hideFooter id="P-07.1 · Alta de cliente">
        <AltaCliente
          onGuardado={async () => {
            await recargar();
            alta.toggle();
          }}
          onCancelar={alta.toggle}
        />
      </FormPanel>

      <FormPanel title={`Historial de trabajos — ${hist?.razon_social ?? ""}`} open={!!hist} onClose={() => setHist(null)}>
        <p className="text-xs text-muted-foreground">
          El historial se conectará cuando Órdenes esté ligado a la base.
        </p>
      </FormPanel>
    </Shell>
  );
}

function AltaCliente({ onGuardado, onCancelar }: { onGuardado: () => void; onCancelar: () => void }) {
  const [razonSocial, setRazonSocial] = useState("");
  const [rfc, setRfc] = useState("");
  const [notas, setNotas] = useState("");
  const [contacto, setContacto] = useState("");
  const [puesto, setPuesto] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function guardar(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError(null);
    if (!razonSocial.trim()) {
      setError("La razón social es obligatoria.");
      return;
    }
    setGuardando(true);
    try {
      await insforge.auth.getCurrentUser();
      const cli = await dbInsert<{ id: number }>("clientes", {
        razon_social: razonSocial.trim(),
        rfc: rfc.trim() || null,
        notas: notas.trim() || null,
      });
      const clienteId = cli?.[0]?.id;
      if (contacto.trim() && clienteId) {
        await dbInsert("contactos", {
          cliente_id: clienteId,
          nombre: contacto.trim(),
          puesto: puesto.trim() || null,
          telefono: telefono.trim() || null,
          email: email.trim() || null,
          principal: true,
        });
      }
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
        <span className="font-bold">Razón social</span>
        <input className="wf-input" value={razonSocial} onChange={(e) => setRazonSocial(e.target.value)} required />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">RFC</span>
        <input className="wf-input" value={rfc} onChange={(e) => setRfc(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-xs md:col-span-2">
        <span className="font-bold">Notas</span>
        <textarea className="wf-input h-16" value={notas} onChange={(e) => setNotas(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Contacto principal</span>
        <input className="wf-input" value={contacto} onChange={(e) => setContacto(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Puesto</span>
        <input className="wf-input" value={puesto} onChange={(e) => setPuesto(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Teléfono</span>
        <input className="wf-input" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-bold">Email</span>
        <input type="email" className="wf-input" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      {error && <p className="md:col-span-2 text-xs text-red-600">{error}</p>}
      <div className="md:col-span-2 flex justify-end gap-2">
        <button type="button" className="wf-btn" onClick={onCancelar}>Cancelar</button>
        <button type="button" className="wf-btn" disabled={guardando} onClick={() => guardar()}>{guardando ? "Guardando…" : "Guardar"}</button>
      </div>
    </form>
  );
}
