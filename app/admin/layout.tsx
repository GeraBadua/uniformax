import type { Metadata } from "next";
import AdminLayoutClient from "./AdminLayoutClient";

export const metadata: Metadata = {
  title: "Admin",
  description: "Panel de administracion UniformaX.",
  openGraph: {
    title: "UniformaX | Admin",
    description: "Panel de administracion UniformaX.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Admin",
    description: "Panel de administracion UniformaX.",
    images: ["/og-uniformax.svg"],
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
