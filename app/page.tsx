import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  HeartPulse,
  ChefHat,
  HardHat,
  Shirt,
  Wind,
  ShieldCheck,
  Palette,
  Truck,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";
import productos from "@/data/productos.json";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Uniformes profesionales",
  description:
    "Descubre uniformes escolares, medicos, gourmet y laborales con personalizacion incluida.",
  openGraph: {
    title: "UniformaX | Uniformes profesionales",
    description:
      "Descubre uniformes escolares, medicos, gourmet y laborales con personalizacion incluida.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Uniformes profesionales",
    description:
      "Descubre uniformes escolares, medicos, gourmet y laborales con personalizacion incluida.",
    images: ["/og-uniformax.svg"],
  },
};

const categorias = [
  { icon: BookOpen, name: "Escolar", desc: "Uniformes cómodos y duraderos para el día a día escolar." },
  { icon: HeartPulse, name: "Médico", desc: "Filipinas, batas y pants con tejido transpirable." },
  { icon: ChefHat, name: "Gourmet", desc: "Mandiles y filipinas para cocina y servicio." },
  { icon: HardHat, name: "Laboral", desc: "Overoles, chalecos y camisas de alta resistencia." },
  { icon: Shirt, name: "Playeras", desc: "Algodón peinado ideales para bordar o serigrafiar." },
  { icon: Wind, name: "Sudaderas", desc: "Felpa interior con capucha para clima frío." },
];

const razones = [
  {
    icon: ShieldCheck,
    title: "Calidad garantizada",
    desc: "Telas certificadas y costuras reforzadas que aseguran prendas duraderas.",
  },
  {
    icon: Palette,
    title: "Personalización incluida",
    desc: "Bordados, viniles y serigrafía para que tu marca luzca en cada prenda.",
  },
  {
    icon: Truck,
    title: "Entregas a tiempo",
    desc: "Producción nacional con control de calidad que cumple los plazos pactados.",
  },
];

const destacados = productos.slice(0, 4);

export default function Home() {
  return (
    <main>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-brand-navy">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 md:flex-row md:py-28">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/80">
              UniformaX
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Uniformes que representan{" "}
              <span className="text-brand-orange">tu marca</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
              Soluciones en vestimenta corporativa con bordados de alta precisión,
              entregas ágiles y asesoría dedicada para tu equipo.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link
                href="/#catalogo"
                className="rounded-full bg-brand-orange px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 active:scale-95"
              >
                Ver Catálogo
              </Link>
              <Link
                href="/cotizacion"
                className="rounded-full border border-white/30 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10 active:scale-95"
              >
                Solicitar Cotización
              </Link>
            </div>
          </div>
          <div className="relative flex-1">
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-brand-orange/20 to-white/5 p-1 sm:aspect-square">
              <div className="flex size-full items-center justify-center rounded-[calc(1.5rem-4px)] bg-brand-navy/50">
                <div className="flex flex-col items-center gap-2 text-white/20">
                  <Shirt className="size-16" />
                  <span className="text-xs font-semibold uppercase tracking-widest">
                    UniformaX
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -left-32 -top-32 size-64 rounded-full bg-brand-orange/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 size-48 rounded-full bg-white/5 blur-3xl" />
      </section>

      {/* ─── CATEGORÍAS ─── */}
      <section id="catalogo" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
              Categorías
            </span>
            <h2 className="mt-2 text-3xl font-bold text-brand-navy">
              Encuentra lo que necesitas
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map((cat) => (
              <Link
                key={cat.name}
                href={`/catalogo?categoria=${cat.name}`}
                className="group rounded-2xl border border-brand-navy/10 bg-white p-6 shadow-sm transition hover:shadow-md hover:scale-[1.02] hover:border-brand-orange/30"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange transition group-hover:bg-brand-orange group-hover:text-white">
                  <cat.icon className="size-5" />
                </div>
                <h3 className="text-lg font-semibold text-brand-navy">{cat.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-brand-navy/60">
                  {cat.desc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-orange transition group-hover:gap-1.5">
                  Explorar <ArrowRight className="size-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DESTACADOS ─── */}
      <section className="bg-brand-navy/5 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
              Destacados
            </span>
            <h2 className="mt-2 text-3xl font-bold text-brand-navy">
              Productos más buscados
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destacados.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── POR QUÉ UNIFORMAX ─── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
              Por qué UniformaX
            </span>
            <h2 className="mt-2 text-3xl font-bold text-brand-navy">
              Confianza que se nota
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {razones.map((r) => (
              <div
                key={r.title}
                className="group rounded-2xl border border-brand-navy/10 bg-white p-8 text-center shadow-sm transition hover:shadow-md hover:scale-[1.02]"
              >
                <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange transition group-hover:bg-brand-orange group-hover:text-white">
                  <r.icon className="size-6" />
                </div>
                <h3 className="text-lg font-semibold text-brand-navy">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/60">
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COTIZACIÓN RÁPIDA ─── */}
      <section className="bg-brand-orange py-20">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl font-bold text-white">
            ¿Necesitas uniformes en volumen?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-white/80">
            Cotiza con nuestro equipo y recibe un plan a la medida con precios
            preferenciales por mayoreo.
          </p>
          <Link
            href="/cotizacion"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-brand-orange transition hover:brightness-95 active:scale-95"
          >
            Solicitar cotización <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* ─── CTA FINAL ─── */}
      <section className="bg-brand-navy py-20">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl font-bold text-white">
            Listo para uniformar a tu equipo
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-white/70">
            Descubre nuestra colección completa de uniformes profesionales y
            encuentra el estilo perfecto para tu marca.
          </p>
          <Link
            href="/#catalogo"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 active:scale-95"
          >
            Explorar catálogo completo <ShoppingCart className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
