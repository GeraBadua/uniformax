import Link from "next/link";
import {
  Camera,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Shirt,
  ThumbsUp,
} from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Catalogo", href: "/catalogo" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Contacto", href: "/#contacto" },
];

const categoryLinks = [
  { label: "Escolar", href: "/catalogo?categoria=Escolar" },
  { label: "Médico", href: "/catalogo?categoria=M%C3%A9dico" },
  { label: "Gourmet", href: "/catalogo?categoria=Gourmet" },
  { label: "Laboral", href: "/catalogo?categoria=Laboral" },
];

const contactItems = [
  { icon: Mail, label: "ventas@uniformax.com" },
  { icon: PhoneCall, label: "+52 55 1234 5678" },
  { icon: MapPin, label: "Ciudad de Mexico" },
];

const socialLinks = [
  { label: "Instagram", icon: Camera, href: "https://instagram.com" },
  { label: "Facebook", icon: ThumbsUp, href: "https://facebook.com" },
  { label: "X", icon: MessageCircle, href: "https://x.com" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.2fr_2fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-semibold tracking-wide">
            <Shirt className="h-5 w-5 text-brand-orange" />
            <span>UniformaX</span>
          </div>
          <p className="max-w-xs text-sm text-white/80">Tu equipo, tu imagen.</p>
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="rounded-full border border-white/20 p-2 text-white/80 transition hover:border-brand-orange hover:text-brand-orange"
                target="_blank"
                rel="noreferrer"
              >
                <link.icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80">
              Navegacion
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-brand-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80">
              Categorias
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-brand-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80">
              Contacto
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              {contactItems.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4 text-brand-orange" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/70 sm:flex-row">
          <span>Copyright 2026 UniformaX</span>
          <span>Calidad uniforme, estilo seguro.</span>
        </div>
      </div>
    </footer>
  );
}
