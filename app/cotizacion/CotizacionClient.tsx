"use client";

import { useState } from "react";
import Link from "next/link";

const categorias = [
  "Escolar",
  "Medico",
  "Gourmet",
  "Laboral",
  "Playeras",
  "Sudaderas",
] as const;

const tallas = ["XS", "S", "M", "L", "XL", "XXL"] as const;

type FormState = {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  tipo: string;
  cantidad: string;
  tallas: string[];
  personalizacion: "si" | "no";
  descripcion: string;
  fecha: string;
  notas: string;
};

export default function CotizacionClient() {
  const [form, setForm] = useState<FormState>({
    nombre: "",
    empresa: "",
    email: "",
    telefono: "",
    tipo: "",
    cantidad: "",
    tallas: [],
    personalizacion: "no",
    descripcion: "",
    fecha: "",
    notas: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (key: keyof FormState, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleTalla = (talla: string) => {
    setForm((prev) => {
      const exists = prev.tallas.includes(talla);
      return {
        ...prev,
        tallas: exists
          ? prev.tallas.filter((item) => item !== talla)
          : [...prev.tallas, talla],
      };
    });
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.nombre.trim()) nextErrors.nombre = "Requerido";
    if (!form.empresa.trim()) nextErrors.empresa = "Requerido";
    if (!form.email.trim()) nextErrors.email = "Requerido";
    if (!form.telefono.trim()) nextErrors.telefono = "Requerido";
    if (!form.tipo.trim()) nextErrors.tipo = "Requerido";
    if (!form.cantidad.trim()) nextErrors.cantidad = "Requerido";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center">
          <h1 className="text-3xl font-bold text-brand-navy">
            ¡Cotizacion enviada! Te responderemos en 24-48 horas.
          </h1>
          <Link
            href="/catalogo"
            className="mt-6 rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Volver al catalogo
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="mb-8">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-orange">
            UniformaX
          </span>
          <h1 className="mt-1 text-3xl font-bold text-brand-navy">Cotizacion</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-lg"
        >
          <div className="grid gap-8 lg:grid-cols-2">
            <section className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
                Datos del solicitante
              </h2>
              <Input
                label="Nombre completo"
                value={form.nombre}
                onChange={(value) => updateField("nombre", value)}
                error={errors.nombre}
              />
              <Input
                label="Empresa u organizacion"
                value={form.empresa}
                onChange={(value) => updateField("empresa", value)}
                error={errors.empresa}
              />
              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={(value) => updateField("email", value)}
                error={errors.email}
              />
              <Input
                label="Telefono"
                value={form.telefono}
                onChange={(value) => updateField("telefono", value)}
                error={errors.telefono}
              />
            </section>

            <section className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
                Detalles del pedido
              </h2>
              <div>
                <Label>Tipo de uniforme</Label>
                <select
                  value={form.tipo}
                  onChange={(event) => updateField("tipo", event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2 text-sm text-brand-navy outline-none transition focus:border-brand-orange"
                >
                  <option value="">Selecciona una categoria</option>
                  {categorias.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.tipo && (
                  <p className="mt-1 text-xs text-brand-orange">
                    {errors.tipo}
                  </p>
                )}
              </div>
              <Input
                label="Cantidad aproximada"
                type="number"
                value={form.cantidad}
                onChange={(value) => updateField("cantidad", value)}
                error={errors.cantidad}
              />

              <div>
                <Label>Tallas requeridas</Label>
                <div className="mt-2 flex flex-wrap gap-3">
                  {tallas.map((talla) => (
                    <label
                      key={talla}
                      className="flex items-center gap-2 rounded-full border border-brand-navy/10 px-3 py-1.5 text-xs font-semibold text-brand-navy/70"
                    >
                      <input
                        type="checkbox"
                        checked={form.tallas.includes(talla)}
                        onChange={() => toggleTalla(talla)}
                        className="size-4 rounded border-brand-navy/20 text-brand-orange"
                      />
                      {talla}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <Label>Requiere personalizacion?</Label>
                <div className="mt-2 flex gap-2">
                  {(["si", "no"] as const).map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => updateField("personalizacion", value)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                        form.personalizacion === value
                          ? "bg-brand-orange text-white"
                          : "border border-brand-navy/20 text-brand-navy/60 hover:border-brand-navy/40"
                      }`}
                    >
                      {value === "si" ? "Si" : "No"}
                    </button>
                  ))}
                </div>
              </div>

              {form.personalizacion === "si" && (
                <div>
                  <Label>Describe la personalizacion</Label>
                  <textarea
                    value={form.descripcion}
                    onChange={(event) =>
                      updateField("descripcion", event.target.value)
                    }
                    rows={3}
                    className="mt-2 w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2 text-sm text-brand-navy outline-none transition focus:border-brand-orange"
                    placeholder="Logo, bordado, nombre, etc."
                  />
                </div>
              )}

              <div>
                <Label>Subir logo</Label>
                <input
                  type="file"
                  className="mt-2 w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2 text-sm text-brand-navy file:mr-3 file:rounded-full file:border-0 file:bg-brand-orange/10 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-brand-orange"
                />
              </div>

              <div>
                <Label>Fecha estimada de entrega</Label>
                <input
                  type="date"
                  value={form.fecha}
                  onChange={(event) => updateField("fecha", event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2 text-sm text-brand-navy outline-none transition focus:border-brand-orange"
                />
              </div>

              <div>
                <Label>Notas adicionales</Label>
                <textarea
                  value={form.notas}
                  onChange={(event) => updateField("notas", event.target.value)}
                  rows={3}
                  className="mt-2 w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2 text-sm text-brand-navy outline-none transition focus:border-brand-orange"
                />
              </div>
            </section>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-brand-navy/50">
              Campos obligatorios: nombre, empresa, email, telefono, tipo y
              cantidad.
            </p>
            <button
              type="submit"
              className="rounded-full bg-brand-orange px-6 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Enviar cotizacion
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

function Label({ children }: { children: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
      {children}
    </p>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  error?: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-2xl border border-brand-navy/15 bg-white px-4 py-2 text-sm font-normal text-brand-navy outline-none transition focus:border-brand-orange"
      />
      {error && <span className="text-xs text-brand-orange">{error}</span>}
    </label>
  );
}
