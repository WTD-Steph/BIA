import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PRODUCTS, getProduct, formatIdr } from "@/lib/products";
import { getCategory, GROUP_LABEL } from "@/lib/categories";
import { getVehicle } from "@/lib/vehicles";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { TokopediaButton } from "@/components/TokopediaButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ROUTES } from "@/lib/links";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getProduct(params.slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name} — ${formatIdr(p.priceIdr)}. Tersedia di katalog Berkat Import Asia.`,
  };
}

export default function ProductPage({ params }: Props) {
  const p = getProduct(params.slug);
  if (!p) return notFound();

  const cat = getCategory(p.category);
  const vehicles = p.vehicles.map((vs) => getVehicle(vs)).filter(Boolean);

  return (
    <>
      <Nav />
      <main id="main-content">
        <article className="bg-paper">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 md:grid-cols-[1.1fr_1fr]">
            <div className="aspect-square w-full rounded-lg border border-steel-light bg-paper-card stripes-steel" />

            <div>
              {cat && (
                <Link
                  href={ROUTES.kategoriDetail(cat.slug)}
                  className="font-mono text-[11px] uppercase tracking-wider text-steel hover:text-navy"
                >
                  ← {GROUP_LABEL[cat.group]} · {cat.name}
                </Link>
              )}
              <h1 className="mt-3 text-3xl font-extrabold leading-tight text-ink md:text-4xl">
                {p.name}
              </h1>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-4xl font-extrabold text-navy">
                  {formatIdr(p.priceIdr)}
                </span>
                {p.sold > 0 && (
                  <span className="font-mono text-xs text-steel">
                    {p.sold} terjual
                  </span>
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <TokopediaButton href={p.tokopediaUrl} size="lg" />
                <WhatsAppButton
                  size="lg"
                  variant="outline"
                  message={`Halo BIA, saya tertarik dengan: ${p.name}`}
                />
              </div>

              <dl className="mt-10 space-y-4 border-t border-steel-light pt-6 text-sm">
                <Row label="Kondisi" value="Baru" />
                <Row label="Standar" value="Internasional" />
                <Row label="Pengiriman" value="Seluruh Indonesia" />
                {cat && (
                  <Row
                    label="Kategori"
                    value={
                      <Link
                        href={ROUTES.kategoriDetail(cat.slug)}
                        className="font-semibold text-navy hover:underline"
                      >
                        {cat.name}
                      </Link>
                    }
                  />
                )}
                {vehicles.length > 0 && (
                  <Row
                    label="Cocok untuk"
                    value={
                      <div className="flex flex-wrap gap-2">
                        {vehicles.map((v) => (
                          <Link
                            key={v!.slug}
                            href={ROUTES.mobilDetail(v!.slug)}
                            className="rounded-full border border-steel-light bg-paper px-3 py-1 text-xs font-medium text-ink hover:border-navy hover:text-navy"
                          >
                            {v!.brand} {v!.model}
                          </Link>
                        ))}
                      </div>
                    }
                  />
                )}
              </dl>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-4">
      <dt className="font-mono text-[11px] uppercase tracking-wider text-steel">
        {label}
      </dt>
      <dd className="text-ink">{value}</dd>
    </div>
  );
}
