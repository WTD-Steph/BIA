import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { TrustBand } from "@/components/sections/TrustBand";
import { VehicleGrid } from "@/components/sections/VehicleGrid";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <TrustBand />
        <VehicleGrid />
        <CategoryGrid />
        <FeaturedProducts />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
