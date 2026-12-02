import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { CompanyOverviewSection } from "@/components/about/company-overview-section";
import { ProductExpertiseSection } from "@/components/about/product-expertise-section";
import { AboutIndustriesSection } from "@/components/about/about-industries-section";
import { WhyNMSection } from "@/components/about/why-nm-section";
import { AboutCTASection } from "@/components/about/about-cta-section";

export const metadata: Metadata = {
  title: "About Us | Industrial Abrasives & Tools",
  description:
    "Learn about NM Industries, our industrial abrasive products, cutting & grinding solutions, and surface finishing expertise across industrial applications.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <AboutHero />

      {/* 2. Company Overview */}
      <CompanyOverviewSection />

      {/* 3. Product Expertise (Cutting, Grinding, Polishing, Conditioning, Finishing) */}
      <ProductExpertiseSection />

      {/* 4. Industries & Applications Served */}
      <AboutIndustriesSection />

      {/* 5. Why NM Industries */}
      <WhyNMSection />

      {/* 6. CTA Section */}
      <AboutCTASection />
    </div>
  );
}
