import type { Metadata } from "next";
import PerfilClient from "./PerfilClient";

export const metadata: Metadata = {
  title: "Perfil",
  description: "Consulta pedidos, cotizaciones y datos de tu cuenta.",
  openGraph: {
    title: "UniformaX | Perfil",
    description: "Consulta pedidos, cotizaciones y datos de tu cuenta.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Perfil",
    description: "Consulta pedidos, cotizaciones y datos de tu cuenta.",
    images: ["/og-uniformax.svg"],
  },
};

export default function PerfilPage() {
  return <PerfilClient />;
}
