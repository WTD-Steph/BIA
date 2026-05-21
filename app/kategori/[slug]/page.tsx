import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CATEGORIES, getCategory, GROUP_LABEL } from "@/lib/categories";
import { productsByCategory } from "@/lib/products";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ROUTES } from "@/lib/links";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const cat = getCategory(params.slug);
  if (!cat) return {};
  return {
    title: cat.name,
    description: cat.blurb ?? `${cat.name} impor untuk berbagai tipe mobil.`,
  };
}

export default function CategoryPage({ params }: Props) {
  const cat = getCategory(params.slug);
  if (!cat) return notFound();

  const seeded = productsByCategory(cat.slug);

  return (
    <>
      <Nav />
      <main id="main-content">
        <header className="border-b border-steel-light/60 bg-paper-card">
          <div className="mx-auto max-w-6xl px-6 py-14">
            <Link
              href={ROUTES.kategori}
              className="font-mono text-[11px] uppercase tracking-wider text-steel hover:text-navy"
            >
              ← Semua kategori
            </Link>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-steel">
              {GROUP_LABEL[cat.group]}
            </p>
            <h1 className="mt-1 text-4xl font-extrabold text-ink">{cat.name}</h1>
            {cat.blurb && (
              <p className="mt-3 max-w-2xl text-lg text-ink/70">{cat.blurb}</p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="font-mono text-sm text-steel-dark">
                {cat.count} produk dalam katalog
              </span>
            </div>
          </div>
        </header>

        <section className="bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-14">
            {seeded.length === 0 ? (
              <div className="rounded-lg border border-dashed border-steel-light bg-paper-card p-10 text-center">
                <p className="text-ink/70">
                  Listing detail kategori ini sedang kami unggah ulang. Tanya
                  tim kami untuk daftar lengkap, harga, dan stok terkini.
                </p>
                <div className="mt-5">
                  <WhatsAppButton
                    message={`Halo BIA, saya ingin daftar produk dari kategori "${cat.name}".`}
                  />
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {seeded.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
