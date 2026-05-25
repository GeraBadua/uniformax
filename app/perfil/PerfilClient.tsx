"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Tab = "pedidos" | "cotizaciones" | "datos";

type User = {
  nombre: string;
  email: string;
  tipo: string;
};

export default function PerfilClient() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("pedidos");
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("uniformax_user");
    if (!stored) {
      router.push("/auth");
      return;
    }
    setUser(JSON.parse(stored) as User);
  }, [router]);

  const pedidos = useMemo(
    () => [
      {
        id: "UX-1001",
        fecha: "2026-05-12",
        total: "$4,980.00",
        estado: "En produccion",
      },
      {
        id: "UX-0987",
        fecha: "2026-04-22",
        total: "$2,340.00",
        estado: "En camino",
      },
      {
        id: "UX-0972",
        fecha: "2026-03-04",
        total: "$6,120.00",
        estado: "Entregado",
      },
    ],
    []
  );

  const cotizaciones = useMemo(
    () => [
      { id: "CZ-2001", fecha: "2026-05-18", estado: "En revision" },
      { id: "CZ-1988", fecha: "2026-04-30", estado: "Respondida" },
    ],
    []
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
            UniformaX
          </span>
          <h1 className="mt-2 text-3xl font-bold text-brand-navy">
            Hola, {user?.nombre || "Usuario"}
          </h1>
          <p className="mt-2 text-sm text-brand-navy/60">
            Gestiona pedidos, cotizaciones y datos de tu cuenta.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {([
            { id: "pedidos", label: "Mis pedidos" },
            { id: "cotizaciones", label: "Mis cotizaciones" },
            { id: "datos", label: "Mis datos" },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                tab === item.id
                  ? "bg-brand-navy text-white"
                  : "border border-brand-navy/20 text-brand-navy/60 hover:border-brand-navy/40"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-lg">
          {tab === "pedidos" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-brand-navy">Pedidos</h2>
              <div className="overflow-x-auto rounded-2xl border border-brand-navy/10">
                <table className="min-w-[520px] w-full text-left text-sm">
                  <thead className="bg-brand-navy/5 text-xs uppercase tracking-[0.2em] text-brand-navy/60">
                    <tr>
                      <th className="px-4 py-3">Pedido</th>
                      <th className="px-4 py-3">Fecha</th>
                      <th className="px-4 py-3">Total</th>
                      <th className="px-4 py-3">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pedidos.map((pedido) => (
                      <tr
                        key={pedido.id}
                        className="border-t border-brand-navy/10"
                      >
                        <td className="px-4 py-3 font-semibold text-brand-navy">
                          {pedido.id}
                        </td>
                        <td className="px-4 py-3 text-brand-navy/60">
                          {pedido.fecha}
                        </td>
                        <td className="px-4 py-3 text-brand-navy/60">
                          {pedido.total}
                        </td>
                        <td className="px-4 py-3 text-brand-navy/60">
                          {pedido.estado}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "cotizaciones" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-brand-navy">
                Cotizaciones
              </h2>
              {cotizaciones.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-brand-navy/20 bg-brand-navy/5 p-8 text-center text-sm text-brand-navy/60">
                  No tienes cotizaciones registradas.
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-brand-navy/10">
                  <table className="min-w-[440px] w-full text-left text-sm">
                    <thead className="bg-brand-navy/5 text-xs uppercase tracking-[0.2em] text-brand-navy/60">
                      <tr>
                        <th className="px-4 py-3">Folio</th>
                        <th className="px-4 py-3">Fecha</th>
                        <th className="px-4 py-3">Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cotizaciones.map((cotizacion) => (
                        <tr
                          key={cotizacion.id}
                          className="border-t border-brand-navy/10"
                        >
                          <td className="px-4 py-3 font-semibold text-brand-navy">
                            {cotizacion.id}
                          </td>
                          <td className="px-4 py-3 text-brand-navy/60">
                            {cotizacion.fecha}
                          </td>
                          <td className="px-4 py-3 text-brand-navy/60">
                            {cotizacion.estado}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === "datos" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-brand-navy">Mis datos</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <Info label="Nombre" value={user?.nombre || "-"} />
                <Info label="Email" value={user?.email || "-"} />
                <Info label="Tipo de cuenta" value={user?.tipo || "-"} />
                <Info
                  label="Empresa"
                  value={user?.tipo === "Empresa" ? "UniformaX" : "-"}
                />
              </div>
            </div>
          )}
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              localStorage.removeItem("uniformax_user");
              router.push("/");
            }}
            className="rounded-full border border-brand-navy/20 px-5 py-2 text-sm font-semibold text-brand-navy transition hover:border-brand-navy/40"
          >
            Cerrar sesion
          </button>
        </div>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-brand-navy/10 bg-brand-navy/5 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/50">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold text-brand-navy">{value}</p>
    </div>
  );
}
