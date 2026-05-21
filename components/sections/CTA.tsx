import { TokopediaButton } from "../TokopediaButton";
import { WhatsAppButton } from "../WhatsAppButton";
import { TOKOPEDIA_STORE_URL } from "@/lib/links";

export function CTA() {
  return (
    <section className="border-b border-steel-light/60 bg-paper">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-ink md:text-4xl">
          Tidak ketemu partnya?
        </h2>
        <p className="mt-4 text-lg text-ink/70">
          Foto sparepart lama atau tulis tipe mobil + tahun. Tim kami bantu cari
          yang cocok, biasanya jawab dalam 1 jam.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <WhatsAppButton
            size="lg"
            message="Halo BIA, saya butuh sparepart untuk: "
          />
          <TokopediaButton
            href={TOKOPEDIA_STORE_URL}
            label="Buka toko di Tokopedia"
            size="lg"
            variant="outline"
          />
        </div>
      </div>
    </section>
  );
}
