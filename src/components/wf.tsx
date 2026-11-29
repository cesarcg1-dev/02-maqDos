import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import { useSesion } from "@/hooks/use-sesion";
import { cerrarSesion } from "@/lib/session";

const navPorRol = {
  dueno: [
    { to: "/", label: "Dashboard" },
    { to: "/clientes", label: "Clientes (CRM)" },
    { to: "/cotizaciones", label: "Cotizaciones" },
    { to: "/ordenes", label: "Órdenes de Trabajo" },
    { to: "/produccion", label: "Producción" },
    { to: "/avance", label: "Avance de OT" },
    { to: "/personal", label: "Personal" },
    { to: "/inventario", label: "Inventario" },
    { to: "/maquinaria", label: "Maquinaria" },
  ],
  operador: [
    { to: "/dashboard/operador", label: "Mi dashboard" },
    { to: "/captura", label: "Capturar piezas" },
    { to: "/avance", label: "Avance de OT" },
    { to: "/ordenes", label: "Órdenes de Trabajo" },
    { to: "/inventario", label: "Inventario" },
    { to: "/maquinaria", label: "Maquinaria" },
  ],
  gerente: [
    { to: "/dashboard/gerente", label: "Mi dashboard" },
    { to: "/produccion", label: "Producción" },
    { to: "/avance", label: "Avance de OT" },
    { to: "/ordenes", label: "Órdenes de Trabajo" },
    { to: "/personal", label: "Personal" },
    { to: "/inventario", label: "Inventario" },
    { to: "/maquinaria", label: "Maquinaria" },
  ],
  almacen: [
    { to: "/dashboard/almacen", label: "Mi dashboard" },
    { to: "/inventario", label: "Inventario" },
    { to: "/ordenes", label: "Órdenes de Trabajo" },
  ],
  personal: [
    { to: "/personal", label: "Mi panel (RH)" },
    { to: "/produccion", label: "Producción" },
    { to: "/ordenes", label: "Órdenes de Trabajo" },
    { to: "/maquinaria", label: "Maquinaria" },
  ],
} as const;

const PANTALLAS: Record<string, { id: string; nombre: string }> = {
  "/entrar": { id: "P-01", nombre: "Entrada / login" },
  "/landing": { id: "P-15", nombre: "Landing page pública" },
  "/": { id: "P-02", nombre: "Centro de Control (Dueño)" },
  "/dashboard/operador": { id: "P-03", nombre: "Dashboard del Operador" },
  "/dashboard/gerente": { id: "P-04", nombre: "Dashboard del Gerente" },
  "/dashboard/almacen": { id: "P-05", nombre: "Dashboard del Almacén" },
  "/personal": { id: "P-06", nombre: "Personal (RH)" },
  "/clientes": { id: "P-07", nombre: "Clientes y Contactos" },
  "/cotizaciones": { id: "P-08", nombre: "Cotizaciones" },
  "/ordenes": { id: "P-09", nombre: "Órdenes de Trabajo" },
  "/produccion": { id: "P-10", nombre: "Producción" },
  "/inventario": { id: "P-11", nombre: "Inventario y Materiales" },
  "/maquinaria": { id: "P-12", nombre: "Maquinaria y Activos" },
  "/avance": { id: "P-13", nombre: "Avance de la OT" },
  "/captura": { id: "P-14", nombre: "Capturar piezas" },
};

export function Shell({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }) {
  const { rol, listo, usuario } = useSesion();
  const navigate = useNavigate();
  const location = useLocation();
  const pantalla = PANTALLAS[location.pathname];

  useEffect(() => {
    if (listo && !rol) navigate({ to: "/entrar", replace: true });
  }, [listo, rol, navigate]);

  if (!listo || !rol || !usuario) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background font-mono text-foreground">
        <div className="wf-box p-6 text-sm">Cargando sesión…</div>
      </div>
    );
  }

  const enlaces = navPorRol[rol];

  return (
    <div className="flex min-h-screen bg-background font-mono text-foreground">
      <aside className="w-56 shrink-0 border-r-2 border-dashed border-border p-4">
        <div className="wf-box mb-4 p-3 text-center text-sm font-bold">[ LOGO TALLER ]</div>
        <div className="wf-box mb-4 p-2 text-xs">
          <div className="font-bold">{usuario.nombre}</div>
          <div className="mt-1 text-muted-foreground">{usuario.puesto}</div>
          <button
            onClick={() => {
              cerrarSesion();
              navigate({ to: "/entrar", replace: true });
            }}
            className="wf-btn mt-2 w-full"
          >
            Cambiar usuario
          </button>
        </div>
        <nav className="flex flex-col gap-2">
          {enlaces.map((n) => (
            <Link key={n.to} to={n.to} className="wf-nav" activeProps={{ className: "wf-nav wf-nav-active" }} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-6">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-border pb-4">
          <h1 className="text-2xl font-bold">{title}</h1>
          <div className="flex flex-wrap gap-2">{actions}</div>
        </header>
        <div className="space-y-6">{children}</div>
        {pantalla && (
          <footer className="mt-8 border-t-2 border-dashed border-border pt-3 text-center text-[11px] text-muted-foreground">
            {pantalla.id} · {pantalla.nombre} · {location.pathname}
          </footer>
        )}
      </main>
    </div>
  );
}

export function Box({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`wf-box p-4 ${className}`}>
      {title && <h2 className="mb-3 text-sm font-bold uppercase tracking-wide">{title}</h2>}
      {children}
    </section>
  );
}

export function Btn({ children, primary, onClick }: { children: ReactNode; primary?: boolean; onClick?: () => void }) {
  return <button onClick={onClick} className={primary ? "wf-btn wf-btn-primary" : "wf-btn"}>{children}</button>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="wf-tag">{children}</span>;
}

export function Table({ cols, rows }: { cols: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr>{cols.map((c) => <th key={c} className="border-b-2 border-border p-2">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-dashed border-border">
              {r.map((c, j) => <td key={j} className="p-2">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Field({ label, type = "text", options, area }: { label: string; type?: string; options?: string[]; area?: boolean }) {
  return (
    <label className="flex flex-col gap-1 text-xs">
      <span className="font-bold">{label}</span>
      {options ? (
        <select className="wf-input">{options.map((o) => <option key={o}>{o}</option>)}</select>
      ) : area ? (
        <textarea className="wf-input h-20" placeholder="..." />
      ) : (
        <input type={type} className="wf-input" placeholder="________" />
      )}
    </label>
  );
}

export function Upload({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-1 text-xs">
      <span className="font-bold">{label}</span>
      <div className="wf-placeholder flex h-20 items-center justify-center">[ Arrastrar archivos PDF / DWG / STEP ]</div>
    </div>
  );
}

export function useToggle() {
  const [open, setOpen] = useState(false);
  return { open, toggle: () => setOpen((o) => !o) };
}

export function FormPanel({ title, open, onClose, children, hideFooter = false, id }: { title: string; open: boolean; onClose: () => void; children: ReactNode; hideFooter?: boolean; id?: string }) {
  if (!open) return null;
  return (
    <div className="wf-overlay fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="wf-box max-h-[90vh] w-full max-w-2xl overflow-auto bg-background p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between border-b-2 border-dashed border-border pb-2">
          <h2 className="text-lg font-bold">{title}</h2>
          <button onClick={onClose} className="wf-btn">✕</button>
        </div>
        {children}
        {!hideFooter && (
          <div className="mt-6 flex justify-end gap-2">
            <Btn onClick={onClose}>Cancelar</Btn>
            <Btn primary onClick={onClose}>Guardar</Btn>
          </div>
        )}
        {id && (
          <div className="mt-4 border-t-2 border-dashed border-border pt-2 text-center text-[11px] text-muted-foreground">
            {id}
          </div>
        )}
      </div>
    </div>
  );
}
