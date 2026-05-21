import type { Metadata } from "next";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CONTACT_EMAIL } from "@/lib/links";
import { SHOP_STATS } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "WhatsApp, email, dan lokasi Berkat Import Asia di Jakarta Pusat.",
};

export default function KontakPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <header className="border-b border-steel-light/60 bg-paper-card">
          <div className="mx-auto max-w-3xl px-6 py-16">
            <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
              Kontak
            </p>
            <h1 className="mt-2 text-4xl font-extrabold text-ink md:text-5xl">
              Tanya cocoknya ke mobil kamu.
            </h1>
            <p className="mt-5 text-lg text-ink/70">
              Cara tercepat: kirim foto sparepart lama atau ketik tipe + tahun
              mobil. Tim kami balas biasanya dalam 1 jam pada jam operasional.
            </p>
          </div>
        </header>

        <section className="bg-paper">
          <div className="mx-auto grid max-w-3xl gap-6 px-6 py-16 md:grid-cols-2">
            <Card
              h="WhatsApp"
              body="Cara paling cepat. Kirim foto, tanya stok, atau minta tim cari padanan part."
              action={
                <WhatsAppButton
                  message="Halo BIA, saya mau tanya sparepart"
                  size="md"
                />
              }
            />
            <Card
              h="Email"
              body="Untuk permintaan B2B, faktur, atau pertanyaan yang lebih panjang."
              action={
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-paper px-4 py-2 text-sm font-semibold text-navy transition hover:bg-navy/5"
                >
                  {CONTACT_EMAIL}
                </a>
              }
            />
            <Card
              h="Lokasi"
              body={`${SHOP_STATS.location}. Kirim ke seluruh Indonesia via JNE, J&T, SiCepat, dan kurir instan untuk Jabodetabek.`}
              action={
                <span className="font-mono text-xs text-steel">
                  Sejak {SHOP_STATS.openSince}
                </span>
              }
            />
            <Card
              h="Jam Operasional"
              body="Senin – Sabtu, 08.00 – 17.00 WIB. Pesan di luar jam tetap kami terima dan dibalas hari kerja berikutnya."
              action={
                <span className="font-mono text-xs text-steel">
                  Zona waktu: GMT+7 (WIB)
                </span>
              }
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Card({
  h,
  body,
  action,
}: {
  h: string;
  body: string;
  action: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-steel-light bg-paper-card p-6">
      <h3 className="text-lg font-bold text-ink">{h}</h3>
      <p className="mt-2 text-sm text-ink/70">{body}</p>
      <div className="mt-4">{action}</div>
    </div>
  );
}
