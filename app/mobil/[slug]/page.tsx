import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { VEHICLES, getVehicle, SEGMENT_LABEL } from "@/lib/vehicles";
import { productsByVehicle } from "@/lib/products";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ROUTES } from "@/lib/links";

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
                  Listing detail untuk {v.brand} {v.model} sedang kami unggah
                  ulang. Tanya tim kami untuk daftar lengkap, harga, dan stok
                  terkini.
                </p>
                <div className="mt-5">
                  <WhatsAppButton
                    message={`Halo BIA, saya butuh sparepart ${v.brand} ${v.model}: `}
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
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
