import { SHOP_STATS } from "@/lib/shop";

export function TrustBand() {
  const items = [
    { k: "Power Merchant Pro", v: "Verifikasi Tokopedia tier 3" },
    { k: "Rating " + SHOP_STATS.rating + "★", v: "Dari pembeli Tokopedia" },
    { k: "Kirim dari Jakarta Pusat", v: "JNE, J&T, SiCepat, Instant" },
    { k: "Cicilan 0%", v: "Berbagai bank via Tokopedia" },
  ];
  return (
    <section className="border-b border-steel-light/60 bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 sm:grid-cols-2 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.k} className="flex flex-col">
            <span className="text-sm font-bold text-white">{it.k}</span>
            <span className="text-xs text-white/70">{it.v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
