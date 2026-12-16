import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ProductCatalogueView } from "@/components/catalogue/product-catalogue-view";
import { products } from "@/data/products";
import { productCategories } from "@/data/categories";

export const metadata: Metadata = {
  title: "Industrial Abrasive Products Catalogue",
  description:
    "Explore our complete range of cutting, grinding, polishing, and surface finishing abrasive solutions across Dura-Kut, Dura-Shine, and PreAb.",
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col bg-background-alt">
      {/* Catalogue Header Hero */}
      <section className="relative overflow-hidden bg-primary py-14 sm:py-18 lg:py-22 text-white">
        <div className="pointer-events-none absolute inset-0 industrial-grid-bg" />
        <div className="pointer-events-none absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

        <Container size="wide" className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/40 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-light">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
              Comprehensive B2B Catalogue
            </span>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Industrial Abrasive Products
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Explore our range of cutting, grinding, polishing, and surface finishing solutions.
            </p>
          </div>
        </Container>
      </section>

      {/* Interactive Catalogue Area */}
      <section className="py-12 sm:py-16">
        <Container size="wide">
          <ProductCatalogueView
            initialProducts={products}
            categories={productCategories}
          />
        </Container>
      </section>
    </div>
  );
}
