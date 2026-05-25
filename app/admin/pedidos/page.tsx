import type { Metadata } from "next";
import AdminPedidosClient from "./AdminPedidosClient";

export const metadata: Metadata = {
  title: "Admin Pedidos",
  description: "Control de pedidos y estados.",
  openGraph: {
    title: "UniformaX | Admin Pedidos",
    description: "Control de pedidos y estados.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Admin Pedidos",
    description: "Control de pedidos y estados.",
    images: ["/og-uniformax.svg"],
  },
};

export default function AdminPedidosPage() {
  return <AdminPedidosClient />;
}
