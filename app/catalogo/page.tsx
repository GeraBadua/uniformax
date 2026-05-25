import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogoContent from "./CatalogoContent";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Catalogo",
  description: "Explora el catalogo completo de uniformes por categoria.",
  openGraph: {
    title: "UniformaX | Catalogo",
    description: "Explora el catalogo completo de uniformes por categoria.",
    images: ["/og-uniformax.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniformaX | Catalogo",
    description: "Explora el catalogo completo de uniformes por categoria.",
    images: ["/og-uniformax.svg"],
  },
};

export default function CatalogoPage() {
  return (
      <Suspense fallback={<CatalogoSkeleton />}>
        <CatalogoContent />
      </Suspense>
    );
}

function CatalogoSkeleton() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 space-y-3">
          <Skeleton className="h-3 w-24 rounded-full" />
          <Skeleton className="h-8 w-64" />
        </div>
        <div className="mb-8 flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className="h-8 w-24 rounded-full" />
          ))}
        </div>
        <Skeleton className="mb-6 h-4 w-40" />
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-brand-navy/10 bg-white"
            >
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
              <div className="space-y-3 p-4">
                <Skeleton className="h-3 w-24 rounded-full" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-8 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
