import Link from "next/link";
import { Product, formatIdr } from "@/lib/products";
import { ROUTES } from "@/lib/links";
import { getCategory } from "@/lib/categories";

export function ProductCard({ product }: { product: Product }) {
  const cat = getCategory(product.category);
  return (
    <Link
      href={ROUTES.produkDetail(product.slug)}
      className="group flex flex-col gap-3 rounded-lg border border-steel-light bg-paper-card p-4 transition hover:border-navy hover:shadow-sm"
    >
      <div className="aspect-square w-full rounded-md bg-paper stripes-steel" />
      <div className="flex-1 space-y-1">
        {cat && (
          <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
            {cat.name}
          </p>
        )}
        <h3 className="line-clamp-2 text-sm font-semibold text-ink group-hover:text-navy">
          {product.name}
        </h3>
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-base font-bold text-navy">
          {formatIdr(product.priceIdr)}
        </span>
        {product.sold > 0 && (
          <span className="font-mono text-[11px] text-steel">
            {product.sold} terjual
          </span>
        )}
      </div>
    </Link>
  );
}
