"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPriceMXN } from "@/lib/utils";

export default function CarritoClient() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const subtotal = items.reduce(
    (sum, item) => sum + item.precio * item.cantidad,
    0
  );

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
            <ShoppingBag className="size-10" />
          </div>
          <h1 className="mt-6 text-3xl font-bold text-brand-navy">
            Tu carrito esta vacio
          </h1>
          <p className="mt-2 text-sm text-brand-navy/60">
            Explora nuestro catalogo y agrega productos para continuar.
          </p>
          <Link
            href="/catalogo"
            className="mt-6 rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Ver catalogo
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
            UniformaX
          </span>
          <h1 className="mt-1 text-3xl font-bold text-brand-navy">Carrito</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <section className="space-y-4">
            {items.map((item) => (
              <article
                key={`${item.id}-${item.talla || ""}-${item.color || ""}`}
                className="flex flex-col gap-4 rounded-3xl border border-brand-navy/10 bg-white p-4 shadow-sm sm:flex-row"
              >
                <div className="relative h-28 w-full overflow-hidden rounded-2xl bg-brand-navy/5 sm:w-36">
                  <Image
                    src={item.imagen || "/images/polo-escolar-azul.png"}
                    alt={item.nombre}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-sm font-semibold text-brand-navy">
                        {item.nombre}
                      </h2>
                      <p className="mt-1 text-xs text-brand-navy/60">
                        Talla: {item.talla || "N/A"} · Color: {item.color || "N/A"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        removeItem(
                          `${item.id}|${item.talla || ""}|${item.color || ""}`
                        )
                      }
                      className="flex size-8 items-center justify-center rounded-full border border-brand-navy/10 text-brand-navy/50 transition hover:border-brand-navy/30 hover:text-brand-navy"
                      aria-label="Eliminar"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-full border border-brand-navy/20 bg-white px-2 py-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            `${item.id}|${item.talla || ""}|${item.color || ""}`,
                            item.cantidad - 1
                          )
                        }
                        className="flex size-7 items-center justify-center rounded-full text-brand-navy/60 transition hover:bg-brand-navy/5 hover:text-brand-navy"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="min-w-10 text-center text-sm font-semibold text-brand-navy">
                        {item.cantidad}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            `${item.id}|${item.talla || ""}|${item.color || ""}`,
                            item.cantidad + 1
                          )
                        }
                        className="flex size-7 items-center justify-center rounded-full text-brand-navy/60 transition hover:bg-brand-navy/5 hover:text-brand-navy"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-brand-navy/50">Precio</p>
                      <p className="text-sm font-semibold text-brand-navy">
                        {formatPriceMXN(item.precio)}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <aside className="h-fit rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-brand-navy">Resumen</h2>
            <div className="mt-4 space-y-3 text-sm text-brand-navy/70">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-brand-navy">
                  {formatPriceMXN(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Envio</span>
                <span className="text-xs">Calcular al confirmar</span>
              </div>
              <div className="h-px bg-brand-navy/10" />
              <div className="flex items-center justify-between text-base font-semibold text-brand-navy">
                <span>Total</span>
                <span>{formatPriceMXN(subtotal)}</span>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <Link
                href="/checkout"
                className="flex w-full items-center justify-center rounded-full bg-brand-orange px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Proceder al pago
              </Link>
              <Link
                href="/catalogo"
                className="flex w-full items-center justify-center rounded-full border border-brand-navy/20 bg-white px-4 py-3 text-sm font-semibold text-brand-navy transition hover:border-brand-navy/40"
              >
                Seguir comprando
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
