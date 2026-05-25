import type { Metadata } from "next";
import CotizacionClient from "./CotizacionClient";

export const metadata: Metadata = {
  title: "Cotizacion",
  description: "Solicita una cotizacion personalizada para tu equipo.",
  openGraph: {
    title: "UniformaX | Cotizacion",
    description: "Solicita una cotizacion personalizada para tu equipo.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Cotizacion",
    description: "Solicita una cotizacion personalizada para tu equipo.",
    images: ["/og-uniformax.svg"],
  },
};

export default function CotizacionPage() {
  return <CotizacionClient />;
}
