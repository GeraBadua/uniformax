"use client";

import Link from "next/link";
import { Menu, ShoppingCart, Shirt, User, X } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Catalogo", href: "/catalogo" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.cantidad, 0)
  );

  return (
    <header className="sticky top-0 z-40 bg-brand-navy text-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:py-5">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-wide"
        >
          <Shirt className="h-5 w-5 text-brand-orange" />
          <span>UniformaX</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/90 transition hover:text-brand-orange"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/carrito"
            aria-label="Carrito"
            className="relative rounded-full p-2 transition hover:bg-white/10"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 min-w-[1.25rem] rounded-full bg-brand-orange px-1 text-center text-[0.65rem] font-semibold leading-5 text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            href="/auth"
            aria-label="Acceso"
            className="rounded-full p-2 transition hover:bg-white/10"
          >
            <User className="h-5 w-5" />
          </Link>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="rounded-full p-2 transition hover:bg-white/10 md:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-white/10 bg-brand-navy transition-[max-height,opacity] duration-300 md:hidden",
          isMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-3 px-4 py-4 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg px-2 py-2 text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

    </header>
  );
}
