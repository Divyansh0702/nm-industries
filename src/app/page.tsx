import { HeroSection } from "@/components/home/hero-section";
import { AcknowledgementSection } from "@/components/home/acknowledgement-section";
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

      {/* 2. Special Acknowledgement */}
      <AcknowledgementSection />

      {/* 3. Product Categories Section */}
      <CategoriesSection />

      {/* 4. Featured Products Showcase */}
      <FeaturedProductsSection />

      {/* 5. Brand Families (Dura-Kut, Dura-Shine, PreAb) */}
      <BrandsSection />

      {/* 6. Industries Served */}
      <IndustriesSection />

      {/* 7. Why Choose NM Industries */}
      <WhyChooseSection />

      {/* 8. Conversion & Direct Enquiry CTA */}
      <CTASection />
    </div>
  );
}
