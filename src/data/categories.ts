import type { ProductCategory } from "@/types";

/**
 * 6 Core Product Categories for NM Industries Catalogue:
 * 1. Cutting Wheels
 * 2. Grinding Wheels
 * 3. Flap Discs
 * 4. Polishing Products
 * 5. Non-Woven Abrasives
 * 6. Surface Conditioning Products
 */
export const productCategories: ProductCategory[] = [
  {
    id: "cutting-wheels",
    name: "Cutting Wheels",
    slug: "cutting-wheels",
    description:
      "High-precision abrasive cut-off wheels engineered for clean, rapid cuts across steel, stainless steel (INOX), structural profiles, and pipes.",
    image: "/images/Cutting%20Wheels/durakut_plus_super_thin_cutting_wheels_type41.png",
    itemCount: "4 Products",
    featured: true,
  },
  {
    id: "grinding-wheels",
    name: "Grinding Wheels",
    slug: "grinding-wheels",
    description:
      "Heavy-duty depressed-center grinding wheels built for robust weld bead removal, beveling, snagging, and heavy structural dressing.",
    image: "/images/Grinding%20Wheels/preab_disc_grinding_wheels.png",
    itemCount: "3 Products",
    featured: true,
  },
  {
    id: "flap-discs",
    name: "Flap Discs",
    slug: "flap-discs",
    description:
      "Zirconia and ceramic grain flap discs providing continuous aggressive cutting action, uniform stock removal, and smooth surface blending.",
    image: "/images/Flap%20Discs/durakut_plus_flap_disc.png",
    itemCount: "2 Products",
    featured: true,
  },
  {
    id: "surface-conditioning",
    name: "Surface Conditioning Products",
    slug: "surface-conditioning",
    description:
      "Open-web synthetic abrasive discs and belts for scale cleaning, directional satin finishing, and light deburring without gouging.",
    image: "/images/Surface%20Conditioning%20Products/DK-310_waterproof_paper.png",
    itemCount: "2 Products",
    featured: true,
  },
  {
    id: "polishing-products",
    name: "Polishing Products",
    slug: "polishing-products",
    description:
      "Precision felt bobs, buffing wheels, and fine finishing materials for mirror-luster metal finishing, sanitary piping, and mold refinement.",
    image: "/images/Polishing%20Products/durashine_non_woven_polishing_wheels.png",
    itemCount: "2 Products",
    featured: true,
  },
  {
    id: "non-woven-abrasives",
    name: "Non-Woven Abrasives",
    slug: "non-woven-abrasives",
    description:
      "Three-dimensional synthetic web abrasive pads, unitized wheels, and hand finishing scuff pads for manual deburring and surface preparation.",
    image: "/images/Polishing%20Products/durashine_non_woven_pads.png",
    itemCount: "2 Products",
    featured: true,
  },
];

/**
 * Helper to get a category by its slug
 */
export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return productCategories.find((cat) => cat.slug === slug);
}
