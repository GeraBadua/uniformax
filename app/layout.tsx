import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const metadataBase = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : new URL("http://localhost:3000");

export const metadata: Metadata = {
  title: {
    template: "%s | UniformaX",
    default: "UniformaX",
  },
  description: "Uniformes profesionales con personalizacion y entrega confiable.",
  metadataBase,
  openGraph: {
    title: "UniformaX",
    description: "Uniformes profesionales con personalizacion y entrega confiable.",
    images: ["/og-uniformax.svg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX",
    description: "Uniformes profesionales con personalizacion y entrega confiable.",
    images: ["/og-uniformax.svg"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.className}>
      <body className="antialiased">
        <Navbar />
        <div className="page-transition">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
