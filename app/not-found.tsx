import Link from "next/link";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { ROUTES } from "@/lib/links";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="bg-paper">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
            404
          </p>
          <h1 className="mt-2 text-4xl font-extrabold text-ink">
            Halaman tidak ketemu.
          </h1>
          <p className="mt-4 text-lg text-ink/70">
            Mungkin sparepart yang kamu cari sudah pindah etalase atau slug-nya
            berubah. Coba telusuri ulang.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={ROUTES.mobil}
              className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
            >
              Cari per Mobil
            </Link>
            <Link
              href={ROUTES.kategori}
              className="rounded-full border border-navy/30 bg-paper px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy/5"
            >
              Cari per Kategori
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
