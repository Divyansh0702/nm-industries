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
    <div className="flex flex-col bg-background">
      {/* Catalogue Header Hero */}
      <section className="relative overflow-hidden bg-primary py-14 sm:py-18 lg:py-20 text-white">
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

        <Container size="wide" className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block rounded-md bg-accent/20 border border-accent/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-light mb-4">
              Comprehensive B2B Catalogue
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Industrial Abrasive Products
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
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
