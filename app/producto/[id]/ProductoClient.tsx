"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import productos from "@/data/productos.json";
import ProductCard from "@/components/ProductCard";
import { useCartStore } from "@/store/cartStore";
import { formatPriceMXN } from "@/lib/utils";

type Producto = {
  id: string;
  nombre: string;
  categoria: string;
  precio: number;
  tallas: string[];
  colores: string[];
  descripcion: string;
  imagen: string;
};

const colorMap: Record<string, string> = {
  "Azul Marino": "#0b2545",
  Blanco: "#f8fafc",
  Negro: "#111827",
  Gris: "#9ca3af",
  "Azul Cielo": "#7dd3fc",
  Verde: "#22c55e",
  "Azul Rey": "#2563eb",
  Naranja: "#f97316",
  Rojo: "#ef4444",
  Azul: "#3b82f6",
};

export default function ProductoClient() {
  const params = useParams<{ id: string }>();
  const producto = useMemo(
    () => productos.find((item) => item.id === params.id),
    [params.id]
  ) as Producto | undefined;

  const relacionados = useMemo(() => {
    if (!producto) return [] as Producto[];
    return productos
      .filter(
        (item) =>
          item.categoria === producto.categoria && item.id !== producto.id
      )
      .slice(0, 4) as Producto[];
  }, [producto]);

  if (!producto) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
            UniformaX
          </span>
          <h1 className="mt-2 text-3xl font-bold text-brand-navy">
            Producto no encontrado
          </h1>
          <p className="mt-2 text-sm text-brand-navy/60">
            El producto que buscas no existe o fue removido.
          </p>
          <Link
            href="/catalogo"
            className="mt-6 rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Volver al catalogo
          </Link>
        </div>
      </main>
    );
  }

  const imagenes = [
    producto.imagen,
    relacionados[0]?.imagen || producto.imagen,
    relacionados[1]?.imagen || producto.imagen,
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <section>
            <div className="overflow-hidden rounded-3xl border border-brand-navy/10 bg-white shadow-sm">
              <div className="aspect-[4/3] bg-gradient-to-br from-brand-navy/5 to-brand-orange/5">
                <Image
                  src={producto.imagen}
                  alt={producto.nombre}
                  width={900}
                  height={700}
                  className="size-full object-cover"
                  priority
                />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {imagenes.map((img, idx) => (
                <button
                  key={`${producto.id}-${idx}`}
                  type="button"
                  className="overflow-hidden rounded-2xl border border-brand-navy/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-brand-navy/5 to-brand-orange/5">
                    <Image
                      src={img}
                      alt={`${producto.nombre} ${idx + 1}`}
                      width={320}
                      height={240}
                      className="size-full object-cover"
                    />
                  </div>
                </button>
              ))}
            </div>
          </section>

          <DetalleProducto producto={producto} />
        </div>

          <section className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-brand-navy">
              Productos relacionados
            </h2>
            <Link
              href={`/catalogo?categoria=${encodeURIComponent(
                producto.categoria
              )}`}
              className="text-sm font-semibold text-brand-orange hover:brightness-110"
            >
              Ver mas
            </Link>
          </div>
          {relacionados.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {relacionados.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-brand-navy/20 bg-white/60 p-10 text-center text-sm text-brand-navy/60">
              No hay productos relacionados en esta categoria.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function DetalleProducto({ producto }: { producto: Producto }) {
  const addItem = useCartStore((s) => s.addItem);
  const [talla, setTalla] = useState(producto.tallas[0] || "");
  const [color, setColor] = useState(producto.colores[0] || "");
  const [cantidad, setCantidad] = useState(1);

  return (
    <section className="flex flex-col gap-6">
      <div>
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
          UniformaX
        </span>
        <h1 className="mt-2 text-3xl font-bold text-brand-navy">
          {producto.nombre}
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-2xl font-bold text-brand-navy">
          {formatPriceMXN(producto.precio)}
        </span>
        <span className="rounded-full bg-brand-orange/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-brand-orange">
          {producto.categoria}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-brand-navy/70">
        {producto.descripcion}
      </p>

      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
            Talla
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {producto.tallas.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setTalla(size)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  talla === size
                    ? "bg-brand-navy text-white"
                    : "border border-brand-navy/20 text-brand-navy/70 hover:border-brand-navy/40 hover:text-brand-navy"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
            Color
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {producto.colores.map((tone) => (
              <button
                key={tone}
                type="button"
                onClick={() => setColor(tone)}
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  color === tone
                    ? "border-brand-navy text-brand-navy"
                    : "border-brand-navy/20 text-brand-navy/60 hover:border-brand-navy/40"
                }`}
              >
                <span
                  className="size-3 rounded-full border border-black/10"
                  style={{ backgroundColor: colorMap[tone] || "#cbd5f5" }}
                />
                {tone}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
            Cantidad
          </p>
          <div className="mt-2 inline-flex items-center rounded-full border border-brand-navy/20 bg-white px-2 py-1">
            <button
              type="button"
              onClick={() => setCantidad((value) => Math.max(1, value - 1))}
              className="flex size-8 items-center justify-center rounded-full text-brand-navy/60 transition hover:bg-brand-navy/5 hover:text-brand-navy"
            >
              <Minus className="size-4" />
            </button>
            <span className="min-w-10 text-center text-sm font-semibold text-brand-navy">
              {cantidad}
            </span>
            <button
              type="button"
              onClick={() => setCantidad((value) => value + 1)}
              className="flex size-8 items-center justify-center rounded-full text-brand-navy/60 transition hover:bg-brand-navy/5 hover:text-brand-navy"
            >
              <Plus className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <button
          type="button"
          onClick={() =>
            addItem(
              {
                id: producto.id,
                nombre: producto.nombre,
                precio: producto.precio,
                imagen: producto.imagen,
                talla,
                color,
              },
              cantidad
            )
          }
          className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
        >
          <ShoppingCart className="size-4" />
          Agregar al carrito
        </button>
        <Link
          href="/cotizacion"
          className="flex w-full items-center justify-center rounded-full border border-brand-navy/20 bg-white px-5 py-3 text-sm font-semibold text-brand-navy transition hover:border-brand-navy/40"
        >
          Solicitar cotizacion para este producto
        </Link>
      </div>

      <div className="rounded-2xl border border-brand-navy/10 bg-white/70 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
          Personalizacion
        </p>
        <p className="mt-2 text-sm text-brand-navy/70">
          Podemos bordar tu logo o nombre del equipo. Comparte tu diseno en la
          solicitud de cotizacion para darte opciones de ubicacion, color e
          hilo.
        </p>
      </div>
    </section>
  );
}
