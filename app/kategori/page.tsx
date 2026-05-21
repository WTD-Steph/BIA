import type { Metadata } from "next";
import { Nav } from "@/components/sections/Nav";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Semua Kategori Sparepart",
  description:
    "Telusuri sparepart impor BIA per kategori — rem, suspensi, kemudi, bahan bakar, dan lainnya.",
};

export default function KategoriPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <header className="border-b border-steel-light/60 bg-paper-card">
          <div className="mx-auto max-w-6xl px-6 py-14">
            <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
              Katalog
            </p>
            <h1 className="mt-2 text-4xl font-extrabold text-ink">
              Semua kategori sparepart
            </h1>
          </div>
        </header>
        <CategoryGrid showAll />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
