import { Navbar } from "@/components/ui/navbar";
import { HeroSection } from "@/components/sections/hero-section";
import { PerformanceSection } from "@/components/sections/performance-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { CtaSection } from "@/components/sections/cta-section";
import { Footer } from "@/components/sections/footer";
import { BRAND, SEO } from "@/constants/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: BRAND.name,
  description: SEO.description,
  brand: { "@type": "Brand", name: BRAND.name },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <PerformanceSection />
        <GallerySection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
