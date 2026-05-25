import type { Metadata } from "next";
import CarritoClient from "./CarritoClient";

export const metadata: Metadata = {
  title: "Carrito",
  description: "Revisa y ajusta tus productos antes de continuar al pago.",
  openGraph: {
    title: "UniformaX | Carrito",
    description: "Revisa y ajusta tus productos antes de continuar al pago.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Carrito",
    description: "Revisa y ajusta tus productos antes de continuar al pago.",
    images: ["/og-uniformax.svg"],
  },
};

export default function CarritoPage() {
  return <CarritoClient />;
}
