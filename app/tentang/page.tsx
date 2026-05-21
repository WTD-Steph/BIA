import type { Metadata } from "next";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { TrustBand } from "@/components/sections/TrustBand";
import { CTA } from "@/components/sections/CTA";
import { SHOP_STATS } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Tentang Berkat Import Asia",
  description:
    "Spesialis suku cadang impor berkualitas standar internasional untuk truk ringan dan mobil penumpang. Kirim ke seluruh Indonesia.",
};

export default function TentangPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <header className="border-b border-steel-light/60 bg-paper-card">
          <div className="mx-auto max-w-3xl px-6 py-16">
            <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
              Tentang kami
            </p>
            <h1 className="mt-2 text-4xl font-extrabold text-ink md:text-5xl">
              Sparepart impor yang tahu cocoknya ke mobil apa.
            </h1>
            <p className="mt-5 text-lg text-ink/70">
              {SHOP_STATS.name} ({SHOP_STATS.initialism}) adalah importir suku
              cadang aftermarket berkualitas dengan standar internasional,
              berfokus pada truk ringan komersial dan mobil penumpang populer
              di pasar Indonesia.
            </p>
          </div>
        </header>

        <TrustBand />

        <section className="bg-paper">
          <div className="mx-auto max-w-3xl space-y-10 px-6 py-16">
            <Block
              h="Yang kami kerjakan"
              body="Kami mengimpor dan menyalurkan komponen rem, suspensi, kemudi, bahan bakar, dan starter untuk Isuzu Elf, Mitsubishi Canter & Triton, Hino Dutro, Toyota Hilux/Innova/Fortuner/Avanza/Kijang, Daihatsu Xenia, Suzuki APV/Futura/Carry/Ertiga, dan banyak model lain. Total lebih dari 400 line item aktif."
            />
            <Block
              h="Kenapa beli dari kami"
              body="Setiap komponen mengikuti standar dimensi dan material internasional, sehingga performa dan keawetannya setara produk pabrikan. Setiap part sudah dipetakan ke model dan tahun kendaraan, jadi kemungkinan salah beli jauh lebih kecil. Tim kami siap mengonfirmasi kecocokan sebelum kamu transfer. Kami mengirim ke seluruh Indonesia via JNE, J&T, SiCepat, dengan opsi kurir instan untuk Jabodetabek."
            />
            <Block
              h="Untuk siapa"
              body="Bengkel, fleet operator truk ringan, dan pemilik kendaraan pribadi. Untuk pembelian volume / B2B, hubungi kami via email atau WhatsApp untuk pricing khusus dan term pengiriman."
            />
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}

function Block({ h, body }: { h: string; body: string }) {
  return (
    <div>
      <h2 className="text-2xl font-extrabold text-ink">{h}</h2>
      <p className="mt-3 text-lg leading-relaxed text-ink/70">{body}</p>
    </div>
  );
}
