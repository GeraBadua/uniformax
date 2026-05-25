import type { Metadata } from "next";
import AdminCotizacionesClient from "./AdminCotizacionesClient";

export const metadata: Metadata = {
  title: "Admin Cotizaciones",
  description: "Gestion de cotizaciones recibidas.",
  openGraph: {
    title: "UniformaX | Admin Cotizaciones",
    description: "Gestion de cotizaciones recibidas.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Admin Cotizaciones",
    description: "Gestion de cotizaciones recibidas.",
    images: ["/og-uniformax.svg"],
  },
};

export default function AdminCotizacionesPage() {
  return <AdminCotizacionesClient />;
}
