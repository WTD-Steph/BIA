import type { Metadata } from "next";
import { Nav } from "@/components/sections/Nav";
import { VehicleGrid } from "@/components/sections/VehicleGrid";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Cari Sparepart per Mobil",
  description:
    "Pilih merek dan model mobil kamu untuk lihat sparepart impor yang cocok di BIA.",
};

export default function MobilPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <header className="border-b border-steel-light/60 bg-paper-card">
          <div className="mx-auto max-w-6xl px-6 py-14">
            <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
              Cari per mobil
            </p>
            <h1 className="mt-2 text-4xl font-extrabold text-ink">
              Pilih mobil kamu
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-ink/70">
              Dari truk ringan Isuzu Elf sampai city car Agya/Ayla — pilih model
              untuk lihat sparepart yang fit.
            </p>
          </div>
        </header>
        <VehicleGrid showAll />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
