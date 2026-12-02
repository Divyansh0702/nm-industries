import type { ProductCategory } from "@/types";

/**
 * 8 Core Product Categories for NM Industries Catalogue:
 * 1. Cutting Wheels
 * 2. Grinding Wheels
 * 3. Flap Discs
 * 4. Polishing Products
 * 5. Non-Woven Abrasives
 * 6. Sanding Discs
 * 7. Surface Conditioning Products
 * 8. Specialised Abrasives
 */
export const productCategories: ProductCategory[] = [
  {
    id: "cutting-wheels",
    name: "Cutting Wheels",
    slug: "cutting-wheels",
    description:
      "High-precision abrasive cut-off wheels engineered for clean, rapid cuts across steel, stainless steel (INOX), structural profiles, and pipes.",
    image: "/images/category-cutting-wheels.jpg",
    itemCount: "4 Products",
    featured: true,
  },
  {
    id: "grinding-wheels",
    name: "Grinding Wheels",
    slug: "grinding-wheels",
    description:
      "Heavy-duty depressed-center grinding wheels built for robust weld bead removal, beveling, snagging, and heavy structural dressing.",
    image: "/images/category-grinding-wheels.jpg",
    itemCount: "3 Products",
    featured: true,
  },
  {
    id: "flap-discs",
    name: "Flap Discs",
    slug: "flap-discs",
    description:
      "Zirconia and ceramic grain flap discs providing continuous aggressive cutting action, uniform stock removal, and smooth surface blending.",
    image: "/images/category-flap-discs.jpg",
    itemCount: "2 Products",
    featured: true,
  },
  {
    id: "surface-conditioning",
    name: "Surface Conditioning Products",
    slug: "surface-conditioning",
    description:
      "Open-web synthetic abrasive discs and belts for scale cleaning, directional satin finishing, and light deburring without gouging.",
    image: "/images/product-surface-cond.jpg",
    itemCount: "2 Products",
    featured: true,
  },
  {
    id: "polishing-products",
    name: "Polishing Products",
    slug: "polishing-products",
    description:
      "Precision felt bobs, buffing wheels, and fine finishing materials for mirror-luster metal finishing, sanitary piping, and mold refinement.",
    image: "/images/category-polishing-products.jpg",
    itemCount: "2 Products",
    featured: true,
  },
  {
    id: "non-woven-abrasives",
    name: "Non-Woven Abrasives",
    slug: "non-woven-abrasives",
    description:
      "Three-dimensional synthetic web abrasive pads, unitized wheels, and hand finishing scuff pads for manual deburring and surface preparation.",
    image: "/images/category-non-woven-abrasives.jpg",
    itemCount: "2 Products",
    featured: true,
  },
  {
    id: "sanding-discs",
    name: "Sanding Discs",
    slug: "sanding-discs",
    description:
      "Heavy resin-fiber discs and hook-and-loop sanding abrasive discs for rapid paint stripping, weld leveling, and uniform surface preparation.",
    image: "/images/category-sanding-discs.jpg",
    itemCount: "2 Products",
    featured: true,
  },
  {
    id: "specialised-abrasives",
    name: "Specialised Abrasives",
    slug: "specialised-abrasives",
    description:
      "Vitrified mounted points, tungsten carbide burrs, and tailored specialty abrasive tools for die grinding, tight contours, and complex tooling.",
    image: "/images/category-specialised-abrasives.jpg",
    itemCount: "2 Products",
    featured: false,
  },
];

/**
 * Helper to get a category by its slug
 */
export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return productCategories.find((cat) => cat.slug === slug);
}
