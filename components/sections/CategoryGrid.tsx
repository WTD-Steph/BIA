import Link from "next/link";
import { CATEGORIES, GROUP_LABEL, categoriesByGroup } from "@/lib/categories";
import { ROUTES } from "@/lib/links";

interface Props {
  /** When true, show every category. When false, show top groups. */
  showAll?: boolean;
}

export function CategoryGrid({ showAll = false }: Props) {
  const grouped = categoriesByGroup();
  const groups = (Object.keys(grouped) as Array<keyof typeof grouped>).filter(
    (g) => grouped[g].length > 0
  );
  const visibleGroups = showAll
    ? groups
    : groups.filter((g) => g !== "lainnya");

  return (
    <section className="border-b border-steel-light/60 bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
              Kategori
            </p>
            <h2 className="mt-1 text-3xl font-extrabold text-ink">
              Belanja per jenis sparepart
            </h2>
          </div>
          {!showAll && (
            <Link
              href={ROUTES.kategori}
              className="hidden text-sm font-semibold text-navy hover:underline md:inline-block"
            >
              Lihat semua kategori →
            </Link>
          )}
        </div>

        <div className="space-y-10">
          {visibleGroups.map((g) => (
            <div key={g}>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-steel-dark">
                {GROUP_LABEL[g]}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {grouped[g].map((c) => (
                  <Link
                    key={c.slug}
                    href={ROUTES.kategoriDetail(c.slug)}
                    className="group flex items-start justify-between gap-3 rounded-md border border-steel-light bg-paper-card p-4 transition hover:border-navy"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink group-hover:text-navy">
                        {c.name}
                      </p>
                      {c.blurb && (
                        <p className="mt-1 line-clamp-2 text-xs text-ink/60">
                          {c.blurb}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 rounded-full bg-paper px-2 py-0.5 font-mono text-[11px] text-steel-dark">
                      {c.count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {!showAll && (
          <p className="mt-8 text-sm text-ink/60">
            Total {CATEGORIES.length} kategori, lebih dari 400 produk.
          </p>
        )}
      </div>
    </section>
  );
}
