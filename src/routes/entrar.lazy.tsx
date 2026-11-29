import { createLazyFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { iniciarSesion } from "@/lib/auth";
import { guardarSesion } from "@/lib/session";

const INICIO_POR_ROL: Record<string, string> = {
  dueno: "/",
  operador: "/dashboard/operador",
  gerente: "/dashboard/gerente",
  almacen: "/dashboard/almacen",
  personal: "/personal",
  rh: "/personal",
};

// Mapa DB rol -> rol de la UI
function rolUi(rolDb: string): string {
  return rolDb === "rh" ? "personal" : rolDb;
}

export const Route = createLazyFileRoute("/entrar")({
  component: Entrar,
});

function Entrar() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCargando(true);
    const r = await iniciarSesion(email.trim(), password);
    setCargando(false);
    if (!r.ok) {
      setError(r.error);
      return;
    }
    const rol = rolUi(r.usuario.rol);
    guardarSesion(rol as never);
    navigate({ to: INICIO_POR_ROL[rol] ?? "/" });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6 font-mono text-foreground">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <div className="wf-box mx-auto mb-4 inline-block px-6 py-3 text-sm font-bold">[ LOGO TALLER ]</div>
          <h1 className="text-2xl font-bold">Sistema de Gestión del Taller</h1>
          <p className="mt-1 text-sm text-muted-foreground">Inicia sesión con tu cuenta.</p>
        </div>

        <form onSubmit={onSubmit} className="wf-box space-y-4 p-6">
          <label className="block text-xs">
            <span className="mb-1 block uppercase">Correo</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-border bg-background px-3 py-2 text-sm"
              autoComplete="username"
            />
          </label>
          <label className="block text-xs">
            <span className="mb-1 block uppercase">Contraseña</span>
            <div className="relative">
              <input
                type={mostrarPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-border bg-background px-3 py-2 pr-10 text-sm"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setMostrarPassword((v) => !v)}
                aria-label={mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {mostrarPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </label>
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={cargando}
            className="w-full border border-foreground bg-foreground px-4 py-2 text-sm font-bold text-background disabled:opacity-50"
          >
            {cargando ? "Entrando…" : "Entrar"}
          </button>
        </form>

        <p className="text-center text-[11px] text-muted-foreground">
          Autenticación real contra InsForge. Usuarios de prueba: cesarcg1@gmail.com, ope@prueba.com, pro@prueba.com, rh@preueba.com, alm@prueba.com.
        </p>
        <p className="text-center text-[11px]">
          <Link to="/landing" className="text-muted-foreground underline underline-offset-2 hover:text-foreground">
            Ver la presentación del sistema
          </Link>
        </p>
        <p className="text-center text-[11px] text-muted-foreground">P-01 · Entrada / login · /entrar</p>
      </div>
    </div>
  );
}
