import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "../ProductCard";

export function FeaturedProducts() {
  return (
    <section className="border-b border-steel-light/60 bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10">
          <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
            Produk pilihan
          </p>
          <h2 className="mt-1 text-3xl font-extrabold text-ink">
            Terlaris &amp; baru masuk
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.slice(0, 8).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
