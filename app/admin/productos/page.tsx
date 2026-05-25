import type { Metadata } from "next";
import AdminProductosClient from "./AdminProductosClient";

export const metadata: Metadata = {
  title: "Admin Productos",
  description: "Gestion del catalogo de productos.",
  openGraph: {
    title: "UniformaX | Admin Productos",
    description: "Gestion del catalogo de productos.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Admin Productos",
    description: "Gestion del catalogo de productos.",
    images: ["/og-uniformax.svg"],
  },
};

export default function AdminProductosPage() {
  return <AdminProductosClient />;
}
