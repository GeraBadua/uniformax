"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Tab = "login" | "registro";

export default function AuthClient() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("login");
  const [login, setLogin] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [registro, setRegistro] = useState({
    nombre: "",
    email: "",
    password: "",
    confirm: "",
    tipo: "Personal",
    empresa: "",
    terminos: false,
  });

  useEffect(() => {
    const stored = localStorage.getItem("uniformax_user");
    if (stored) router.push("/perfil");
  }, [router]);

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nombre = login.email.split("@")[0] || "Usuario";
    localStorage.setItem(
      "uniformax_user",
      JSON.stringify({ nombre, email: login.email, tipo: "Personal" })
    );
    router.push("/perfil");
  };

  const handleRegistro = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const tipo = registro.tipo;
    const nombre = registro.nombre || "Usuario";
    localStorage.setItem(
      "uniformax_user",
      JSON.stringify({ nombre, email: registro.email, tipo })
    );
    router.push("/perfil");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="mb-8 text-center">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
            UniformaX
          </span>
          <h1 className="mt-2 text-3xl font-bold text-brand-navy">
            Acceso a tu cuenta
          </h1>
          <p className="mt-2 text-sm text-brand-navy/60">
            Gestiona pedidos, cotizaciones y tus datos en un solo lugar.
          </p>
        </div>

        <div className="mx-auto max-w-xl rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-lg">
          <div className="mb-6 flex rounded-full border border-brand-navy/10 bg-brand-navy/5 p-1">
            {([
              { id: "login", label: "Login" },
              { id: "registro", label: "Registro" },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  tab === item.id
                    ? "bg-brand-navy text-white"
                    : "text-brand-navy/60"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === "login" ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                label="Email"
                type="email"
                value={login.email}
                onChange={(value) =>
                  setLogin((prev) => ({ ...prev, email: value }))
                }
              />
              <Input
                label="Contrasena"
                type="password"
                value={login.password}
                onChange={(value) =>
                  setLogin((prev) => ({ ...prev, password: value }))
                }
              />
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-brand-navy/60">
                  <input
                    type="checkbox"
                    checked={login.remember}
                    onChange={(event) =>
                      setLogin((prev) => ({
                        ...prev,
                        remember: event.target.checked,
                      }))
                    }
                    className="size-4 rounded border-brand-navy/20 text-brand-orange"
                  />
                  Recordarme
                </label>
                <Link href="#" className="text-brand-orange">
                  ¿Olvidaste tu contrasena?
                </Link>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Iniciar sesion
              </button>

              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-brand-navy/40">
                <span className="h-px flex-1 bg-brand-navy/10" />
                o continua con
                <span className="h-px flex-1 bg-brand-navy/10" />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-full border border-brand-navy/15 px-4 py-2 text-sm font-semibold text-brand-navy/70 transition hover:border-brand-navy/30"
                >
                  <GoogleIcon className="size-4" />
                  Google
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-full border border-brand-navy/15 px-4 py-2 text-sm font-semibold text-brand-navy/70 transition hover:border-brand-navy/30"
                >
                  <FacebookIcon className="size-4" />
                  Facebook
                </button>
              </div>
              <div className="rounded-2xl border border-brand-navy/10 bg-brand-navy/5 p-4 text-xs text-brand-navy/60">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
                  Acceso admin
                </p>
                <p className="mt-2">
                  Para entrar al panel, usa el acceso de admin.
                </p>
                <Link
                  href="/admin"
                  className="mt-3 inline-flex items-center justify-center rounded-full border border-brand-navy/20 px-3 py-1.5 text-xs font-semibold text-brand-navy transition hover:border-brand-navy/40"
                >
                  Ir a panel admin
                </Link>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegistro} className="space-y-4">
              <Input
                label="Nombre completo"
                value={registro.nombre}
                onChange={(value) =>
                  setRegistro((prev) => ({ ...prev, nombre: value }))
                }
              />
              <Input
                label="Email"
                type="email"
                value={registro.email}
                onChange={(value) =>
                  setRegistro((prev) => ({ ...prev, email: value }))
                }
              />
              <Input
                label="Contrasena"
                type="password"
                value={registro.password}
                onChange={(value) =>
                  setRegistro((prev) => ({ ...prev, password: value }))
                }
              />
              <Input
                label="Confirmar contrasena"
                type="password"
                value={registro.confirm}
                onChange={(value) =>
                  setRegistro((prev) => ({ ...prev, confirm: value }))
                }
              />

              <div>
                <Label>Tipo de cuenta</Label>
                <div className="mt-2 flex gap-2">
                  {["Personal", "Empresa"].map((tipo) => (
                    <button
                      key={tipo}
                      type="button"
                      onClick={() =>
                        setRegistro((prev) => ({ ...prev, tipo }))
                      }
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                        registro.tipo === tipo
                          ? "bg-brand-navy text-white"
                          : "border border-brand-navy/20 text-brand-navy/60 hover:border-brand-navy/40"
                      }`}
                    >
                      {tipo}
                    </button>
                  ))}
                </div>
              </div>

              {registro.tipo === "Empresa" && (
                <Input
                  label="Nombre de empresa"
                  value={registro.empresa}
                  onChange={(value) =>
                    setRegistro((prev) => ({ ...prev, empresa: value }))
                  }
                />
              )}

              <label className="flex items-center gap-2 text-sm text-brand-navy/60">
                <input
                  type="checkbox"
                  checked={registro.terminos}
                  onChange={(event) =>
                    setRegistro((prev) => ({
                      ...prev,
                      terminos: event.target.checked,
                    }))
                  }
                  className="size-4 rounded border-brand-navy/20 text-brand-orange"
                />
                Acepto los terminos y condiciones
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Crear cuenta
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

function Label({ children }: { children: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
      {children}
    </p>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-2xl border border-brand-navy/15 bg-white px-4 py-2 text-sm font-normal text-brand-navy outline-none transition focus:border-brand-orange"
      />
    </label>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M23.4 12.3c0-.8-.1-1.3-.2-1.9H12v3.6h6.5c-.1 1-.7 2.4-2 3.4l-.1.2 3.6 2.8.2-.1c2-1.8 3.2-4.4 3.2-8z"
        fill="#4285F4"
      />
      <path
        d="M12 24c3.2 0 5.8-1 7.7-2.7l-3.6-2.8c-1 .7-2.2 1.2-4 1.2-3 0-5.5-2-6.4-4.7l-.2.1-3.7 2.9v.2C3.6 21.4 7.6 24 12 24z"
        fill="#34A853"
      />
      <path
        d="M5.6 14.9c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2l-.1-.2-3.8-3v.2A12 12 0 0 0 0 12.9a12 12 0 0 0 1.7 6.2l3.9-3.1z"
        fill="#FBBC05"
      />
      <path
        d="M12 4.8c1.8 0 3 .8 3.7 1.5l2.7-2.6C16.6 2 14.3 1 12 1 7.6 1 3.6 3.6 1.7 7.8l3.9 3.1C6.5 6.8 9 4.8 12 4.8z"
        fill="#EA4335"
      />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="#1877F2"
    >
      <path d="M13.6 21v-7.6H16l.4-3h-2.8V8.4c0-.9.2-1.6 1.6-1.6h1.4V4.1c-.7-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.2H7.1v3h2.8V21h3.7z" />
    </svg>
  );
}
