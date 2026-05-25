import { Skeleton } from "@/components/ui/skeleton";

export default function ProductoLoading() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-brand-navy/5">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <section>
            <div className="overflow-hidden rounded-3xl border border-brand-navy/10 bg-white">
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {Array.from({ length: 3 }).map((_, idx) => (
                <Skeleton key={idx} className="aspect-[4/3] w-full rounded-2xl" />
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="space-y-3">
              <Skeleton className="h-3 w-24 rounded-full" />
              <Skeleton className="h-8 w-64" />
            </div>
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-16 w-full" />
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-40" />
            </div>
            <Skeleton className="h-12 w-full rounded-full" />
            <Skeleton className="h-12 w-full rounded-full" />
          </section>
        </div>

        <div className="mt-16 space-y-4">
          <Skeleton className="h-6 w-48" />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-56 w-full rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
