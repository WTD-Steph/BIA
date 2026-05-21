export function TrustBand() {
  const items = [
    { k: "Standar Internasional", v: "Komponen impor presisi tinggi" },
    { k: "400+ Produk Aktif", v: "Rem, suspensi, kemudi, bahan bakar" },
    { k: "Kirim Seluruh Indonesia", v: "JNE, J&T, SiCepat, kurir instan" },
    { k: "Konsultasi Gratis", v: "Tim respon < 1 jam pada jam kerja" },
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
