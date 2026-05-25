import type { Metadata } from "next";
import { ChartBar, ClipboardList, FileText, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Resumen de metricas y pedidos recientes.",
  openGraph: {
    title: "UniformaX | Admin",
    description: "Resumen de metricas y pedidos recientes.",
    images: ["/og-uniformax.svg"],
  },
};

const metrics = [
  { label: "Pedidos hoy", value: "12", icon: ClipboardList },
  { label: "Ingresos del mes", value: "$48,320", icon: ChartBar },
  { label: "Cotizaciones pendientes", value: "7", icon: FileText },
  { label: "Productos activos", value: "16", icon: Package },
];

const bars = [62, 45, 72, 58, 90, 67, 80];

const pedidos = [
  { id: "UX-2011", cliente: "Grupo Lumen", fecha: "2026-05-23", total: "$8,240", estado: "Confirmado" },
  { id: "UX-2010", cliente: "Clinica Santa", fecha: "2026-05-22", total: "$3,480", estado: "Enviado" },
  { id: "UX-2009", cliente: "Colegio Prisma", fecha: "2026-05-22", total: "$5,120", estado: "Pendiente" },
  { id: "UX-2008", cliente: "Chef Lab", fecha: "2026-05-21", total: "$2,760", estado: "Confirmado" },
  { id: "UX-2007", cliente: "Taller Oeste", fecha: "2026-05-20", total: "$4,980", estado: "Enviado" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-brand-navy">Dashboard</h1>
        <p className="text-sm text-brand-navy/60">
          Vista general del rendimiento de UniformaX.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <article
              key={metric.label}
              className="rounded-2xl border border-brand-navy/10 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/50">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-brand-navy">
                    {metric.value}
                  </p>
                </div>
                <div className="flex size-10 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                  <Icon className="size-5" />
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-brand-navy">
            Ultimos 7 dias
          </h2>
          <span className="text-xs text-brand-navy/50">Pedidos</span>
        </div>
        <div className="mt-6 flex items-end gap-3">
          {bars.map((value, idx) => (
            <div
              key={`bar-${idx}`}
              className="flex-1 rounded-full bg-brand-orange/20"
              style={{ height: `${value}%` }}
            >
              <div
                className="h-full rounded-full bg-brand-orange"
                style={{ opacity: 0.8 }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-brand-navy">Ultimos pedidos</h2>
          <span className="text-xs text-brand-navy/50">5 registros</span>
        </div>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-brand-navy/10">
          <table className="min-w-[640px] w-full text-left text-sm">
            <thead className="bg-brand-navy/5 text-xs uppercase tracking-[0.2em] text-brand-navy/60">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Fecha</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((pedido) => (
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
      </section>
    </div>
  );
}
