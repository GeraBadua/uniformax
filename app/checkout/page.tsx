import type { Metadata } from "next";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Completa tus datos y confirma el pedido.",
  openGraph: {
    title: "UniformaX | Checkout",
    description: "Completa tus datos y confirma el pedido.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Checkout",
    description: "Completa tus datos y confirma el pedido.",
    images: ["/og-uniformax.svg"],
  },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
