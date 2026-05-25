"use client";

import { useMemo, useState } from "react";

const pedidos = [
  { id: "UX-3010", cliente: "Colegio Prisma", fecha: "2026-05-23", total: "$4,320", estado: "Pendiente" },
  { id: "UX-3009", cliente: "Clinica Santa", fecha: "2026-05-22", total: "$6,120", estado: "Confirmado" },
  { id: "UX-3008", cliente: "Chef Lab", fecha: "2026-05-21", total: "$2,780", estado: "Enviado" },
  { id: "UX-3007", cliente: "Grupo Lumen", fecha: "2026-05-20", total: "$8,220", estado: "Confirmado" },
  { id: "UX-3006", cliente: "Taller Oeste", fecha: "2026-05-19", total: "$3,110", estado: "Pendiente" },
  { id: "UX-3005", cliente: "Sport Max", fecha: "2026-05-18", total: "$5,640", estado: "Enviado" },
  { id: "UX-3004", cliente: "Restaurante Norte", fecha: "2026-05-18", total: "$2,460", estado: "Pendiente" },
  { id: "UX-3003", cliente: "Hospital San Jorge", fecha: "2026-05-17", total: "$7,980", estado: "Confirmado" },
  { id: "UX-3002", cliente: "Colegio Atlas", fecha: "2026-05-16", total: "$3,430", estado: "Enviado" },
  { id: "UX-3001", cliente: "Factory Lab", fecha: "2026-05-15", total: "$4,120", estado: "Pendiente" },
];

const estados = ["Todos", "Pendiente", "Confirmado", "Enviado"] as const;

export default function AdminPedidosClient() {
  const [filtro, setFiltro] = useState<(typeof estados)[number]>("Todos");

  const data = useMemo(() => {
    if (filtro === "Todos") return pedidos;
    return pedidos.filter((pedido) => pedido.estado === filtro);
  }, [filtro]);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-brand-navy">Pedidos</h1>
        <p className="text-sm text-brand-navy/60">
          Controla el estado de los pedidos activos.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {estados.map((estado) => (
          <button
            key={estado}
            type="button"
            onClick={() => setFiltro(estado)}
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
              filtro === estado
                ? "bg-brand-navy text-white"
                : "border border-brand-navy/20 text-brand-navy/60 hover:border-brand-navy/40"
            }`}
          >
            {estado}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-3xl border border-brand-navy/10 bg-white shadow-sm">
        <table className="min-w-[640px] w-full text-left text-sm">
          <thead className="bg-brand-navy/5 text-xs uppercase tracking-[0.2em] text-brand-navy/60">
            <tr>
              <th className="px-4 py-3">#ID</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Estado</th>
            </tr>
          </thead>
          <tbody>
            {data.map((pedido) => (
              <tr key={pedido.id} className="border-t border-brand-navy/10">
                <td className="px-4 py-3 font-semibold text-brand-navy">
                  {pedido.id}
                </td>
                <td className="px-4 py-3 text-brand-navy/60">
                  {pedido.cliente}
                </td>
                <td className="px-4 py-3 text-brand-navy/60">
                  {pedido.fecha}
                </td>
                <td className="px-4 py-3 text-brand-navy/60">
                  {pedido.total}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      pedido.estado === "Pendiente"
                        ? "bg-orange-100 text-orange-700"
                        : pedido.estado === "Confirmado"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {pedido.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
