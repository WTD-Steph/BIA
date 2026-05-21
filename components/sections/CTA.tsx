import Link from "next/link";
import { WhatsAppButton } from "../WhatsAppButton";
import { ROUTES } from "@/lib/links";

export function CTA() {
  return (
    <section className="border-b border-steel-light/60 bg-paper">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-ink md:text-4xl">
          Tidak ketemu partnya?
        </h2>
        <p className="mt-4 text-lg text-ink/70">
          Foto sparepart lama atau tulis tipe mobil + tahun. Tim kami bantu cari
          padanan yang cocok, biasanya jawab dalam 1 jam.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <WhatsAppButton
            size="lg"
            message="Halo BIA, saya butuh sparepart untuk: "
          />
          <Link
            href={ROUTES.kategori}
            className="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-paper px-6 py-3 text-base font-semibold text-navy transition hover:bg-navy/5"
          >
            Telusuri Katalog
          </Link>
        </div>
      </div>
    </section>
  );
}
