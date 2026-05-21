import Link from "next/link";
import { ROUTES, TOKOPEDIA_STORE_URL } from "@/lib/links";
import { SHOP_STATS } from "@/lib/shop";

export function Hero() {
  return (
    <section className="hero-blueprint relative overflow-hidden border-b border-steel-light/60">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-navy/20 bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-navy">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            Power Merchant Pro · Tokopedia
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-6xl">
            Suku cadang impor{" "}
            <span className="text-navy">untuk truk ringan</span> &amp; mobil
            penumpang.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink/70">
            {SHOP_STATS.activeProducts}+ produk untuk Isuzu Elf, Mitsubishi
            Canter, Hino Dutro, Toyota Hilux/Innova, dan banyak lagi. Kirim dari{" "}
            {SHOP_STATS.location}, sejak {SHOP_STATS.openSince}.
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
              Cari per Kategori
            </Link>
            <a
              href={TOKOPEDIA_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-2 py-3 text-sm font-semibold text-ink/70 transition hover:text-navy"
            >
              Lihat semua di Tokopedia →
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-lg border border-steel-light bg-paper-card p-6 shadow-sm">
            <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
              Statistik toko
            </p>
            <div className="mt-4 grid grid-cols-2 gap-6">
              <Stat label="Rating" value={SHOP_STATS.rating.toFixed(1)} suffix="★" />
              <Stat label="Followers" value={SHOP_STATS.followers.toLocaleString("id-ID")} />
              <Stat label="Terjual" value={SHOP_STATS.itemsSold.toLocaleString("id-ID")} suffix="produk" />
              <Stat label="Listing" value={SHOP_STATS.activeProducts.toLocaleString("id-ID")} suffix="aktif" />
            </div>
            <div className="mt-6 border-t border-steel-light pt-4 text-xs text-ink/70">
              <span className="font-semibold text-navy">{SHOP_STATS.badge}</span>{" "}
              di Tokopedia · {SHOP_STATS.location}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
        {label}
      </p>
      <p className="mt-1 text-2xl font-bold text-ink">
        {value}
        {suffix && (
          <span className="ml-1 text-sm font-medium text-ink/60">{suffix}</span>
        )}
      </p>
    </div>
  );
}
