import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import { USUARIOS, guardarSesion } from "@/lib/session";

export const Route = createLazyFileRoute("/entrar")({
  component: Entrar,
});

function Entrar() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6 font-mono text-foreground">
      <div className="w-full max-w-3xl space-y-6">
        <div className="text-center">
          <div className="wf-box mx-auto mb-4 inline-block px-6 py-3 text-sm font-bold">[ LOGO TALLER ]</div>
          <h1 className="text-2xl font-bold">Sistema de Gestión del Taller</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Selecciona tu usuario para entrar. Cada rol ve su propio dashboard.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {USUARIOS.map((u) => (
            <button
              key={u.rol}
              onClick={() => {
                guardarSesion(u.rol);
                navigate({ to: u.inicio });
              }}
              className="wf-box p-4 text-left transition-colors hover:bg-muted"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wide">{u.etiqueta}</span>
                <span className="wf-tag">Entrar →</span>
              </div>
              <div className="mt-2 text-lg font-bold">{u.nombre}</div>
              <div className="text-xs text-muted-foreground">{u.puesto}</div>
              <div className="mt-2 text-xs">{u.descripcion}</div>
            </button>
          ))}
        </div>

        <p className="text-center text-[11px] text-muted-foreground">
          Demo sin contraseña: la autenticación real llegará con el backend (fase 4 del plan).
        </p>
      </div>
    </div>
  );
}
