import type { Metadata } from "next";
import AuthClient from "./AuthClient";

export const metadata: Metadata = {
  title: "Acceso",
  description: "Inicia sesion o crea una cuenta en UniformaX.",
  openGraph: {
    title: "UniformaX | Acceso",
    description: "Inicia sesion o crea una cuenta en UniformaX.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Acceso",
    description: "Inicia sesion o crea una cuenta en UniformaX.",
    images: ["/og-uniformax.svg"],
  },
};

export default function AuthPage() {
  return <AuthClient />;
}
