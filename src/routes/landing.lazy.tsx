import { createLazyFileRoute, Link } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/landing")({
  component: Landing,
});

const modulos = [
  {
    titulo: "Clientes y cotizaciones",
    detalle: "Contactos, oportunidades y cotizaciones con IVA, folio y total calculado.",
  },
  {
    titulo: "Órdenes y producción",
    detalle: "Kanban por etapa, ruta de operaciones y captura real del avance por pieza.",
  },
  {
    titulo: "Inventario y maquinaria",
    detalle: "Materiales, stock crítico, hoja de vida de equipos y mantenimiento.",
  },
];

const pasos = [
  { numero: "1", titulo: "Registra al cliente", detalle: "Razón social, contacto y oportunidad en un solo lugar." },
  { numero: "2", titulo: "Cotiza el trabajo", detalle: "Subtotal, IVA y total con folio automático." },
  { numero: "3", titulo: "Arranca la orden", detalle: "Asigna cliente, pieza, fechas y ruta de operaciones." },
  { numero: "4", titulo: "Mide el avance", detalle: "Captura piezas buenas y rechazadas por día y proceso." },
];

const beneficios = [
  "Un folio de punta a punta: cotización, OT y capturas conectadas.",
  "Datos reales en InsForge, no una maqueta con cifras fijas.",
  "Cada rol entra solo a lo que le toca: dueño, operador, gerente, almacén y RH.",
];

function Landing() {
  return (
    <div className="min-h-screen bg-background font-mono text-foreground">
      <header className="sticky top-0 z-10 border-b-2 border-dashed border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/landing" className="text-sm font-bold">
            01-Maq<span className="text-chart-1">Dos</span>Mex
          </Link>
          <nav className="flex flex-wrap items-center gap-4 text-xs">
            <a href="#que-hace" className="hover:underline">Qué hace</a>
            <a href="#como" className="hover:underline">Cómo funciona</a>
            <a href="#por-que" className="hover:underline">Por qué</a>
            <Link to="/entrar" className="wf-btn wf-btn-primary">Entrar</Link>
          </nav>
        </div>
      </header>

      <section className="bg-primary px-4 py-16 text-primary-foreground">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-widest opacity-80">
            Sistema de gestión · Taller de maquinado
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
            Del requerimiento del cliente al avance real de la orden.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed opacity-90">
            MaqDosMex reúne clientes, cotizaciones, órdenes de trabajo, producción,
            inventario y maquinaria en una sola herramienta para el piso del taller.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/entrar" className="wf-btn wf-btn-primary">Entrar al sistema</Link>
            <a href="#como" className="wf-btn border-primary-foreground/60 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
              Ver cómo funciona
            </a>
          </div>
          <div className="mt-7 flex flex-wrap gap-2 text-[11px]">
            <span className="wf-tag border-primary-foreground/40 bg-transparent text-primary-foreground">Folios automáticos</span>
            <span className="wf-tag border-primary-foreground/40 bg-transparent text-primary-foreground">Avance por pieza</span>
            <span className="wf-tag border-primary-foreground/40 bg-transparent text-primary-foreground">Datos reales</span>
          </div>
        </div>
      </section>

      <section id="que-hace" className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-xl font-bold">Lo que resuelve</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Tres áreas conectadas, sin hojas de cálculo sueltas.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {modulos.map((m) => (
            <article key={m.titulo} className="wf-box p-4">
              <div className="mb-3 h-1 w-10 bg-chart-1" />
              <h3 className="text-sm font-bold">{m.titulo}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{m.detalle}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="como" className="border-y-2 border-dashed border-border bg-muted/40 px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xl font-bold">Del cliente al avance, en cuatro pasos</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((p) => (
              <article key={p.numero} className="wf-box p-4">
                <div className="mb-3 flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {p.numero}
                </div>
                <h3 className="text-sm font-bold">{p.titulo}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.detalle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="por-que" className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-xl font-bold">El historial es de la orden, no de quien la recuerda</h2>
        <ul className="mt-6 space-y-3">
          {beneficios.map((b) => (
            <li key={b} className="flex gap-3 text-sm">
              <span className="mt-1 h-3 w-3 shrink-0 bg-chart-1" aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-primary px-4 py-12 text-primary-foreground">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">Todo listo para entrar al taller</h2>
            <p className="mt-1 text-xs opacity-80">Elige tu usuario de prueba y comienza a trabajar.</p>
          </div>
          <Link to="/entrar" className="wf-btn bg-primary-foreground text-primary hover:bg-background">
            Entrar al sistema
          </Link>
        </div>
      </section>

      <footer className="border-t-2 border-dashed border-border px-4 py-6 text-center text-[11px] text-muted-foreground">
        <p>MaqDosMex · Sistema de gestión del taller · {new Date().getFullYear()}</p>
        <p className="mt-2">P-15 · Landing page pública · /landing</p>
      </footer>
    </div>
  );
}
