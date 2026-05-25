"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";
import { formatPriceMXN } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

type Product = {
  id: string;
  nombre: string;
  precio: number;
  imagen: string;
  descripcion: string;
  categoria: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const [wishlisted, setWishlisted] = useState(false);

  const imgSrc = product.imagen;

  return (
    <article
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-brand-navy/10 bg-white shadow-sm transition hover:shadow-md hover:scale-[1.02]"
      onClick={() => router.push(`/producto/${product.id}`)}
    >
      <button
        type="button"
        aria-label={wishlisted ? "Quitar de favoritos" : "Agregar a favoritos"}
        onClick={(e) => {
          e.stopPropagation();
          setWishlisted((v) => !v);
        }}
        className="absolute right-2 top-2 z-10 flex size-8 items-center justify-center rounded-full bg-white/80 text-brand-navy/50 backdrop-blur-sm transition hover:bg-white hover:text-red-500"
      >
        <Heart
          className={`size-4 transition ${wishlisted ? "fill-red-500 text-red-500" : ""}`}
        />
      </button>

      <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-navy/5 to-brand-orange/5">
        <Image
          src={imgSrc}
          alt={product.nombre}
          width={400}
          height={300}
          className="size-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="w-fit rounded-full bg-brand-orange/10 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-widest text-brand-orange">
          {product.categoria}
        </span>
        <h3 className="text-sm font-semibold leading-snug text-brand-navy">
          {product.nombre}
        </h3>
        <p className="text-xs leading-relaxed text-brand-navy/60 line-clamp-2">
          {product.descripcion}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-base font-bold text-brand-navy">
            {formatPriceMXN(product.precio)}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
                addItem({
                  id: product.id,
                  nombre: product.nombre,
                  precio: product.precio,
                  imagen: product.imagen,
                });
              }}
            className="flex items-center gap-1.5 rounded-full bg-brand-orange px-3 py-1.5 text-[0.7rem] font-semibold text-white transition hover:brightness-110 active:scale-95"
          >
            <ShoppingCart className="size-3" />
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
