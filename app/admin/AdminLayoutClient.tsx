"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  FileText,
  LogOut,
} from "lucide-react";

export default function AdminLayoutClient({
  children,
}: {
  children: ReactNode;
}) {
  const [authed, setAuthed] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setAuthed(Boolean(localStorage.getItem("uniformax_admin")));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("uniformax_admin");
    setAuthed(false);
  };

  if (!authed) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/10">
        <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20">
          <div className="w-full rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-lg">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
              UniformaX Admin
            </p>
            <h1 className="mt-2 text-2xl font-bold text-brand-navy">
              Acceso restringido
            </h1>
            <p className="mt-1 text-sm text-brand-navy/60">
              Ingresa con tus credenciales para continuar.
            </p>
            <AdminLogin onSuccess={() => setAuthed(true)} />
          </div>
        </div>
      </main>
    );
  }

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/productos", label: "Productos", icon: Package },
    { href: "/admin/pedidos", label: "Pedidos", icon: ClipboardList },
    { href: "/admin/cotizaciones", label: "Cotizaciones", icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-brand-navy/5 text-brand-navy">
      <div className="flex flex-col lg:flex-row">
        <aside className="w-full bg-brand-navy px-6 py-6 text-white lg:sticky lg:top-0 lg:h-screen lg:w-64">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-orange">
              UniformaX
            </p>
            <h2 className="mt-2 text-lg font-semibold">Panel Admin</h2>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-10 flex items-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
          >
            <LogOut className="size-4" />
            Cerrar sesion
          </button>
        </aside>
        <div className="flex-1 px-4 py-8 lg:px-6">{children}</div>
      </div>
    </div>
  );
}

function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [values, setValues] = useState({ user: "", pass: "" });
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (values.user === "admin" && values.pass === "uniformax2025") {
      localStorage.setItem("uniformax_admin", "true");
      onSuccess();
      return;
    }
    setError("Credenciales incorrectas");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
        Usuario
        <input
          value={values.user}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, user: event.target.value }))
          }
          className="rounded-2xl border border-brand-navy/15 px-4 py-2 text-sm font-normal text-brand-navy outline-none transition focus:border-brand-orange"
        />
      </label>
      <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
        Contrasena
        <input
          type="password"
          value={values.pass}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, pass: event.target.value }))
          }
          className="rounded-2xl border border-brand-navy/15 px-4 py-2 text-sm font-normal text-brand-navy outline-none transition focus:border-brand-orange"
        />
      </label>
      {error && <p className="text-sm text-brand-orange">{error}</p>}
      <button
        type="submit"
        className="w-full rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
      >
        Ingresar
      </button>
      <p className="text-xs text-brand-navy/60">
        Usuario: admin · Contrasena: uniformax2025
      </p>
    </form>
  );
}
