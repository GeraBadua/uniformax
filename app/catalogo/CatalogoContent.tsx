"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useMemo } from "react";
import { X } from "lucide-react";
import productos from "@/data/productos.json";
import ProductCard from "@/components/ProductCard";

const categorias = [
  "Escolar",
  "Médico",
  "Gourmet",
  "Laboral",
  "Playeras",
  "Sudaderas",
] as const;

export default function CatalogoContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeCategoria = searchParams.get("categoria") || null;

  const filtrados = useMemo(() => {
    if (!activeCategoria) return productos;
    return productos.filter((p) => p.categoria === activeCategoria);
  }, [activeCategoria]);

  const setCategoria = (cat: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat) {
      params.set("categoria", cat);
    } else {
      params.delete("categoria");
    }
    const qs = params.toString();
    router.push(qs ? `/catalogo?${qs}` : "/catalogo", { scroll: false });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
            UniformaX
          </span>
          <h1 className="mt-1 text-3xl font-bold text-brand-navy">
            Catálogo de Uniformes
          </h1>
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategoria(null)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              !activeCategoria
                ? "bg-brand-navy text-white"
                : "border border-brand-navy/20 text-brand-navy/70 hover:border-brand-navy/40 hover:text-brand-navy"
            }`}
          >
            Todas
          </button>
          {categorias.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() =>
                setCategoria(activeCategoria === cat ? null : cat)
              }
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                activeCategoria === cat
                  ? "bg-brand-navy text-white"
                  : "border border-brand-navy/20 text-brand-navy/70 hover:border-brand-navy/40 hover:text-brand-navy"
              }`}
            >
              {cat}
              {activeCategoria === cat && (
                <X className="ml-1 inline size-3 align-text-top" />
              )}
            </button>
          ))}
        </div>

        <p className="mb-6 text-sm text-brand-navy/60">
          Mostrando {filtrados.length} productos
        </p>

        {filtrados.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {filtrados.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-brand-navy/20 bg-white/60 px-6 py-12 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
              <span className="text-lg">🔍</span>
            </div>
            <p className="text-lg font-semibold text-brand-navy/70">
              Sin resultados
            </p>
            <p className="mt-1 text-sm text-brand-navy/50">
              No hay productos en la categoria &quot;{activeCategoria}&quot;.
            </p>
            <button
              type="button"
              onClick={() => setCategoria(null)}
              className="mt-4 rounded-full bg-brand-orange px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Ver todos los productos
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
