import { HeroSection } from "@/components/home/hero-section";
import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedProductsSection } from "@/components/home/featured-products-section";
import { BrandsSection } from "@/components/home/brands-section";
import { IndustriesSection } from "@/components/home/industries-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { CTASection } from "@/components/home/cta-section";

/* ============================================
   Home Page — NM Industries
   Informational product catalogue website homepage.
   Structured for B2B exploration, product enquiry,
   and technical industrial consultation.
   ============================================ */

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. Impactful Hero Section */}
      <HeroSection />

      {/* 2. Product Categories Section */}
      <CategoriesSection />

      {/* 3. Featured Products Showcase */}
      <FeaturedProductsSection />

      {/* 4. Brand Families (Dura-Kut, Dura-Shine, PreAb) */}
      <BrandsSection />

      {/* 5. Industries Served */}
      <IndustriesSection />

      {/* 6. Why Choose NM Industries */}
      <WhyChooseSection />

      {/* 7. Conversion & Direct Enquiry CTA */}
      <CTASection />
    </div>
  );
}
