import Link from "next/link";
import { BRANDS, vehiclesByBrand } from "@/lib/vehicles";
import { ROUTES } from "@/lib/links";

interface Props {
  /** When true, list every vehicle under every brand. */
  showAll?: boolean;
}

export function VehicleGrid({ showAll = false }: Props) {
  const grouped = vehiclesByBrand();

  return (
    <section className="border-b border-steel-light/60 bg-paper-card">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
              Cari per Mobil
            </p>
            <h2 className="mt-1 text-3xl font-extrabold text-ink">
              Sparepart yang cocok dengan mobil kamu
            </h2>
          </div>
          {!showAll && (
            <Link
              href={ROUTES.mobil}
              className="hidden text-sm font-semibold text-navy hover:underline md:inline-block"
            >
              Lihat semua mobil →
            </Link>
          )}
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {BRANDS.map((brand) => (
            <div key={brand}>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-steel-dark">
                {brand}
              </h3>
              <div className="flex flex-wrap gap-2">
                {grouped[brand].map((v) => (
                  <Link
                    key={v.slug}
                    href={ROUTES.mobilDetail(v.slug)}
                    className="group rounded-md border border-steel-light bg-paper px-3 py-2 text-sm transition hover:border-navy hover:bg-navy/5"
                  >
                    <span className="font-medium text-ink group-hover:text-navy">
                      {v.model}
                    </span>
                    {v.variants && (
                      <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-steel">
                        {v.variants[0]}
                        {v.variants.length > 1 && ` +${v.variants.length - 1}`}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
