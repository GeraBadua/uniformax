"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPriceMXN } from "@/lib/utils";

const steps = [
  "Datos de contacto",
  "Direccion de entrega",
  "Confirmacion",
] as const;

export default function CheckoutClient() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.precio * item.cantidad, 0),
    [items]
  );

  const [step, setStep] = useState(0);
  const [contacto, setContacto] = useState({
    nombre: "",
    email: "",
    telefono: "",
    empresa: "",
  });
  const [direccion, setDireccion] = useState({
    calle: "",
    numero: "",
    colonia: "",
    ciudad: "",
    cp: "",
    estado: "",
    metodo: "Tarjeta",
  });

  const goNext = () => setStep((value) => Math.min(value + 1, 2));
  const goBack = () => setStep((value) => Math.max(value - 1, 0));

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
            UniformaX
          </span>
          <h1 className="mt-1 text-3xl font-bold text-brand-navy">Checkout</h1>
        </div>

        <div className="mb-10 flex flex-wrap gap-4">
          {steps.map((label, index) => {
            const isActive = step === index;
            const isDone = step > index;
            return (
              <div
                key={label}
                className={`flex items-center gap-3 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                  isActive
                    ? "border-brand-navy bg-white text-brand-navy"
                    : isDone
                      ? "border-brand-orange/40 bg-brand-orange/10 text-brand-orange"
                      : "border-brand-navy/10 bg-white/60 text-brand-navy/40"
                }`}
              >
                <span
                  className={`flex size-6 items-center justify-center rounded-full ${
                    isDone
                      ? "bg-brand-orange text-white"
                      : "bg-brand-navy/10 text-brand-navy"
                  }`}
                >
                  {isDone ? <Check className="size-4" /> : index + 1}
                </span>
                {label}
              </div>
            );
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-sm">
            {step === 0 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-brand-navy">
                  Datos de contacto
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    label="Nombre"
                    value={contacto.nombre}
                    onChange={(value) =>
                      setContacto((prev) => ({ ...prev, nombre: value }))
                    }
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={contacto.email}
                    onChange={(value) =>
                      setContacto((prev) => ({ ...prev, email: value }))
                    }
                  />
                  <Input
                    label="Telefono"
                    value={contacto.telefono}
                    onChange={(value) =>
                      setContacto((prev) => ({ ...prev, telefono: value }))
                    }
                  />
                  <Input
                    label="Empresa (opcional)"
                    value={contacto.empresa}
                    onChange={(value) =>
                      setContacto((prev) => ({ ...prev, empresa: value }))
                    }
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-brand-navy">
                  Direccion de entrega
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    label="Calle"
                    value={direccion.calle}
                    onChange={(value) =>
                      setDireccion((prev) => ({ ...prev, calle: value }))
                    }
                  />
                  <Input
                    label="Numero"
                    value={direccion.numero}
                    onChange={(value) =>
                      setDireccion((prev) => ({ ...prev, numero: value }))
                    }
                  />
                  <Input
                    label="Colonia"
                    value={direccion.colonia}
                    onChange={(value) =>
                      setDireccion((prev) => ({ ...prev, colonia: value }))
                    }
                  />
                  <Input
                    label="Ciudad"
                    value={direccion.ciudad}
                    onChange={(value) =>
                      setDireccion((prev) => ({ ...prev, ciudad: value }))
                    }
                  />
                  <Input
                    label="CP"
                    value={direccion.cp}
                    onChange={(value) =>
                      setDireccion((prev) => ({ ...prev, cp: value }))
                    }
                  />
                  <Input
                    label="Estado"
                    value={direccion.estado}
                    onChange={(value) =>
                      setDireccion((prev) => ({ ...prev, estado: value }))
                    }
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
                    Metodo de pago
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      "Tarjeta",
                      "Transferencia",
                      "Pago en tienda",
                    ].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() =>
                          setDireccion((prev) => ({
                            ...prev,
                            metodo: method,
                          }))
                        }
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          direccion.metodo === method
                            ? "bg-brand-navy text-white"
                            : "border border-brand-navy/20 text-brand-navy/70 hover:border-brand-navy/40 hover:text-brand-navy"
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-brand-navy">
                  Confirmacion
                </h2>
                <div className="rounded-2xl border border-brand-navy/10 bg-brand-navy/5 p-4 text-sm text-brand-navy/70">
                  <p className="font-semibold text-brand-navy">Resumen</p>
                  <p className="mt-2">{contacto.nombre || "Nombre"}</p>
                  <p>{contacto.email || "Email"}</p>
                  <p>{contacto.telefono || "Telefono"}</p>
                  <p className="mt-2">
                    {direccion.calle || "Calle"} {direccion.numero || ""},
                    {" "}
                    {direccion.colonia || "Colonia"}
                  </p>
                  <p>
                    {direccion.ciudad || "Ciudad"}, {direccion.estado || "Estado"}
                    {" "}
                    {direccion.cp || "CP"}
                  </p>
                  <p className="mt-2">Pago: {direccion.metodo}</p>
                </div>
                <div className="space-y-2 text-sm">
                  {items.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-brand-navy/20 bg-white/70 p-4 text-center text-sm text-brand-navy/60">
                      Aun no tienes productos agregados.
                    </div>
                  ) : (
                    items.map((item) => (
                    <div
                      key={`resumen-${item.id}`}
                      className="flex items-center justify-between text-brand-navy/70"
                    >
                      <span>
                        {item.nombre} x{item.cantidad}
                      </span>
                      <span className="font-semibold text-brand-navy">
                        {formatPriceMXN(item.precio * item.cantidad)}
                      </span>
                    </div>
                    ))
                  )}
                  <div className="h-px bg-brand-navy/10" />
                  <div className="flex items-center justify-between text-base font-semibold text-brand-navy">
                    <span>Total</span>
                    <span>{formatPriceMXN(subtotal)}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {step > 0 && (
                <button
                  type="button"
                  onClick={goBack}
                  className="rounded-full border border-brand-navy/20 px-4 py-2 text-sm font-semibold text-brand-navy transition hover:border-brand-navy/40"
                >
                  Regresar
                </button>
              )}
              {step < 2 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  Continuar
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    router.push("/checkout/confirmacion");
                  }}
                  className="rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  Confirmar pedido
                </button>
              )}
            </div>
          </section>

          <aside className="h-fit rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-brand-navy">Resumen</h2>
            <div className="mt-4 space-y-3 text-sm text-brand-navy/70">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-brand-navy">
                  {formatPriceMXN(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Envio</span>
                <span className="text-xs">Calcular al confirmar</span>
              </div>
              <div className="h-px bg-brand-navy/10" />
              <div className="flex items-center justify-between text-base font-semibold text-brand-navy">
                <span>Total</span>
                <span>{formatPriceMXN(subtotal)}</span>
              </div>
            </div>
            <Link
              href="/catalogo"
              className="mt-6 flex w-full items-center justify-center rounded-full border border-brand-navy/20 bg-white px-4 py-3 text-sm font-semibold text-brand-navy transition hover:border-brand-navy/40"
            >
              Seguir comprando
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-2xl border border-brand-navy/15 bg-white px-4 py-2 text-sm font-normal text-brand-navy outline-none transition focus:border-brand-orange"
      />
    </label>
  );
}
