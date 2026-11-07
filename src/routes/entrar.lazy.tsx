import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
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
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-border bg-background px-3 py-2 text-sm"
              autoComplete="current-password"
            />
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
      </div>
    </div>
  );
}
