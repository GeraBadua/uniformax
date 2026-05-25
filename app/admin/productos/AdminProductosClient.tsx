"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import productos from "@/data/productos.json";
import { formatPriceMXN } from "@/lib/utils";

export default function AdminProductosClient() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Productos</h1>
          <p className="text-sm text-brand-navy/60">
            Administra el catalogo completo.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-brand-orange px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
        >
          <Plus className="size-4" />
          Agregar producto
        </button>
      </header>

      <div className="overflow-x-auto rounded-3xl border border-brand-navy/10 bg-white shadow-sm">
        <table className="min-w-[720px] w-full text-left text-sm">
          <thead className="bg-brand-navy/5 text-xs uppercase tracking-[0.2em] text-brand-navy/60">
            <tr>
              <th className="px-4 py-3">Imagen</th>
              <th className="px-4 py-3">Nombre</th>
              <th className="px-4 py-3">Categoria</th>
              <th className="px-4 py-3">Precio</th>
              <th className="px-4 py-3">Tallas</th>
              <th className="px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id} className="border-t border-brand-navy/10">
                <td className="px-4 py-3">
                  <div className="relative h-12 w-16 overflow-hidden rounded-xl bg-brand-navy/5">
                    <Image
                      src={producto.imagen}
                      alt={producto.nombre}
                      fill
                      className="object-cover"
                    />
                  </div>
                </td>
                <td className="px-4 py-3 font-semibold text-brand-navy">
                  {producto.nombre}
                </td>
                <td className="px-4 py-3 text-brand-navy/60">
                  {producto.categoria}
                </td>
                <td className="px-4 py-3 text-brand-navy/60">
                  {formatPriceMXN(producto.precio)}
                </td>
                <td className="px-4 py-3 text-brand-navy/60">
                  {producto.tallas.join(", ")}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="flex size-8 items-center justify-center rounded-full border border-brand-navy/10 text-brand-navy/60 transition hover:border-brand-navy/30"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      type="button"
                      className="flex size-8 items-center justify-center rounded-full border border-brand-navy/10 text-brand-navy/60 transition hover:border-brand-navy/30"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
                  Nuevo producto
                </p>
                <h2 className="mt-2 text-xl font-semibold text-brand-navy">
                  Agregar producto
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-brand-navy/60 transition hover:bg-brand-navy/10"
              >
                <X className="size-4" />
              </button>
            </div>
            <form className="mt-6 grid gap-4 md:grid-cols-2">
              <Input label="Nombre" />
              <Input label="Categoria" />
              <Input label="Precio" />
              <Input label="Tallas" />
              <div className="md:col-span-2">
                <Input label="Imagen" />
              </div>
              <div className="md:col-span-2">
                <button
                  type="button"
                  className="w-full rounded-full bg-brand-orange px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  Guardar producto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Input({ label }: { label: string }) {
  return (
    <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
      {label}
      <input className="rounded-2xl border border-brand-navy/15 px-4 py-2 text-sm outline-none transition focus:border-brand-orange" />
    </label>
  );
}
