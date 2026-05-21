import Link from "next/link";
import { ROUTES } from "@/lib/links";
import { CATEGORIES } from "@/lib/categories";

export function Hero() {
  // Pick top categories by count for the spotlight card.
  const topCategories = [...CATEGORIES]
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return (
    <section className="hero-blueprint relative overflow-hidden border-b border-steel-light/60">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
        <div>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-steel-dark">
            Berkat Import Asia · Berkualitas, Standar Internasional
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-6xl">
            Suku cadang impor{" "}
            <span className="text-navy">untuk truk ringan</span> &amp; mobil
            penumpang.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink/70">
            Komponen rem, suspensi, kemudi, bahan bakar, dan starter dengan
            kualitas standar internasional untuk Isuzu Elf, Mitsubishi Canter,
            Hino Dutro, Toyota Hilux/Innova, dan puluhan model lain. Kirim ke
            seluruh Indonesia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={ROUTES.mobil}
              className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-deep"
            >
              Cari per Mobil
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href={ROUTES.kategori}
              className="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-paper px-6 py-3 text-sm font-semibold text-navy transition hover:bg-navy/5"
            >
              Lihat Katalog
            </Link>
          </div>
        </div>

        <aside className="rounded-lg border border-steel-light bg-paper-card p-6 shadow-sm">
          <div className="flex items-baseline justify-between">
            <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
              Kategori Unggulan
            </p>
            <Link
              href={ROUTES.kategori}
              className="text-xs font-semibold text-navy hover:underline"
            >
              Semua →
            </Link>
          </div>
          <ul className="mt-5 divide-y divide-steel-light/70">
            {topCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={ROUTES.kategoriDetail(c.slug)}
                  className="group flex items-center justify-between gap-3 py-3 text-sm"
                >
                  <span className="font-medium text-ink group-hover:text-navy">
                    {c.name}
                  </span>
                  <span className="font-mono text-[11px] text-steel-dark">
                    {c.count} item
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
