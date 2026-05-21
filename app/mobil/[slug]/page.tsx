import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { VEHICLES, getVehicle, SEGMENT_LABEL } from "@/lib/vehicles";
import { productsByVehicle } from "@/lib/products";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TokopediaButton } from "@/components/TokopediaButton";
import { ROUTES, TOKOPEDIA_PRODUCT_LIST_URL } from "@/lib/links";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return VEHICLES.map((v) => ({ slug: v.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const v = getVehicle(params.slug);
  if (!v) return {};
  return {
    title: `Sparepart ${v.brand} ${v.model}`,
    description:
      v.blurb ?? `Sparepart impor untuk ${v.brand} ${v.model} di BIA.`,
  };
}

export default function VehiclePage({ params }: Props) {
  const v = getVehicle(params.slug);
  if (!v) return notFound();

  const seeded = productsByVehicle(v.slug);
  const tokopediaSearch = `${TOKOPEDIA_PRODUCT_LIST_URL}?q=${encodeURIComponent(v.model.split(" ")[0])}`;

  return (
    <>
      <Nav />
      <main id="main-content">
        <header className="border-b border-steel-light/60 bg-paper-card">
          <div className="mx-auto max-w-6xl px-6 py-14">
            <Link
              href={ROUTES.mobil}
              className="font-mono text-[11px] uppercase tracking-wider text-steel hover:text-navy"
            >
              ← Semua mobil
            </Link>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-steel">
              {v.brand} · {SEGMENT_LABEL[v.segment]}
            </p>
            <h1 className="mt-1 text-4xl font-extrabold text-ink">
              {v.brand} {v.model}
            </h1>
            {v.variants && (
              <div className="mt-4 flex flex-wrap gap-2">
                {v.variants.map((vt) => (
                  <span
                    key={vt}
                    className="rounded-full border border-steel-light bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-steel-dark"
                  >
                    {vt}
                  </span>
                ))}
              </div>
            )}
            {v.blurb && (
              <p className="mt-4 max-w-2xl text-lg text-ink/70">{v.blurb}</p>
            )}
          </div>
        </header>

        <section className="bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-14">
            {seeded.length === 0 ? (
              <div className="rounded-lg border border-dashed border-steel-light bg-paper-card p-10 text-center">
                <p className="text-ink/70">
                  Belum ada produk yang kami daftar untuk model ini di situs.
                  Cek langsung di Tokopedia atau tanya tim kami.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <TokopediaButton
                    href={tokopediaSearch}
                    label={`Cari "${v.model.split(" ")[0]}" di Tokopedia`}
                  />
                  <WhatsAppButton
                    message={`Halo BIA, saya butuh sparepart ${v.brand} ${v.model}: `}
                    variant="outline"
                  />
                </div>
              </div>
            ) : (
              <>
                <h2 className="mb-4 text-lg font-bold text-ink">
                  Sparepart yang cocok ({seeded.length})
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {seeded.map((p) => (
                    <ProductCard key={p.slug} product={p} />
                  ))}
                </div>
                <p className="mt-6 text-sm text-ink/60">
                  Tidak ketemu bagian yang kamu cari?{" "}
                  <a
                    href={tokopediaSearch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-navy hover:underline"
                  >
                    Cek seluruh listing di Tokopedia →
                  </a>
                </p>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
