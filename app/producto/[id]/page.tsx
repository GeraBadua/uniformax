import type { Metadata } from "next";
import ProductoClient from "./ProductoClient";

export const metadata: Metadata = {
  title: "Producto",
  description: "Detalle del producto con tallas, colores y compra rapida.",
  openGraph: {
    title: "UniformaX | Producto",
    description: "Detalle del producto con tallas, colores y compra rapida.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Producto",
    description: "Detalle del producto con tallas, colores y compra rapida.",
    images: ["/og-uniformax.svg"],
  },
};

export default function ProductoPage() {
  return <ProductoClient />;
}
