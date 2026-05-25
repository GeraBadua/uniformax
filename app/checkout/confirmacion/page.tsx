import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Confirmacion",
  description: "Tu pedido fue recibido y esta en proceso de confirmacion.",
  openGraph: {
    title: "UniformaX | Confirmacion",
    description: "Tu pedido fue recibido y esta en proceso de confirmacion.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Confirmacion",
    description: "Tu pedido fue recibido y esta en proceso de confirmacion.",
    images: ["/og-uniformax.svg"],
  },
};

export default function ConfirmacionPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center">
        <div className="flex size-24 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="size-12" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-brand-navy">
          ¡Pedido recibido! #UX-00124
        </h1>
        <p className="mt-2 text-sm text-brand-navy/60">
          Te contactaremos en menos de 24 horas para confirmar tu pedido.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/catalogo"
            className="rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Ver más productos
          </Link>
          <button
            type="button"
            className="rounded-full border border-brand-navy/20 px-5 py-2 text-sm font-semibold text-brand-navy transition hover:border-brand-navy/40"
          >
            Descargar resumen (PDF)
          </button>
        </div>
      </div>
    </main>
  );
}
