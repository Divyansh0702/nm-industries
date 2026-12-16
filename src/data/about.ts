import type { ProductExpertiseItem } from "@/types";

/**
 * Product Expertise categories for NM Industries About page.
 * Focuses on practical capabilities: Cutting, Grinding, Polishing, Surface Conditioning, Finishing.
 */
export const productExpertiseList: ProductExpertiseItem[] = [
  {
    id: "cutting",
    title: "Precision Cutting",
    description:
      "Thin and reinforced abrasive cut-off wheels designed for fast, clean, and burr-minimized cuts across steel, stainless steel, and structural sections.",
    image: "/images/Cutting%20Wheels/durakut_plus_super_thin_cutting_wheels_type41.png",
    features: [
      "Extra-thin profiles for reduced material loss",
      "Contaminant-free INOX cutting formulations",
      "Stationary chopsaw wheels for structural sections",
    ],
  },
  {
    id: "grinding",
    title: "Heavy-Duty Grinding",
    description:
      "Depressed-center grinding wheels and bonded abrasive tools engineered for maximum stock removal, root-pass weld cleaning, and beveling.",
    image: "/images/Grinding%20Wheels/preab_disc_grinding_wheels.png",
    features: [
      "High-density grain bonds for heavy downward pressure",
      "Fiberglass reinforcement for operator safety",
      "Controlled grain breakdown to prevent wheel glazing",
    ],
  },
  {
    id: "surface-conditioning",
    title: "Surface Conditioning",
    description:
      "Three-dimensional open-web abrasive products that remove scale, rust, and surface oxidation without removing parent metal.",
    image: "/images/Polishing%20Products/durashine_non_woven_pads.png",
    features: [
      "Non-loading synthetic fiber structure",
      "Even deburring and blending on contoured surfaces",
      "Consistent scratch pattern refinement",
    ],
  },
  {
    id: "polishing",
    title: "Polishing & High Luster",
    description:
      "Unitized wheels, felt bobs, and ultra-fine abrasive materials producing sanitary, architectural, and mirror finishes on stainless steel and brass.",
    image: "/images/Polishing%20Products/durashine_non_woven_polishing_wheels.png",
    features: [
      "Uniform density construction for smooth finishing",
      "Precision conditioning for internal and contoured surfaces",
      "Food and pharmaceutical grade sanitary finishing",
    ],
  },
  {
    id: "finishing",
    title: "Flap Disc Finishing",
    description:
      "Multi-layered abrasive cloth flap discs combining grinding and surface blending in a single tool pass.",
    image: "/images/Flap%20Discs/durakut_plus_flap_disc.png",
    features: [
      "Zirconia alumina for aggressive alloy blending",
      "Ceramic grain for cool cutting on heat-sensitive metals",
      "Angled and flat disc backings for varied geometries",
    ],
  },
];

/**
 * Core factual pillars for "Why NM Industries" on About page
 */
export const aboutPillars = [
  {
    title: "Broad Abrasive Portfolio",
    description:
      "A comprehensive catalogue covering cutting, grinding, flap discs, polishing, and non-woven surface conditioning for workshop and field tasks.",
  },
  {
    title: "Multiple Purpose-Built Brand Families",
    description:
      "Clear product segmentation through Dura-Kut (cutting), Dura-Shine (conditioning and finishing), and PreAb (heavy-duty grinding).",
  },
  {
    title: "Application-Oriented Formulations",
    description:
      "Abrasive grain types, bonding resins, and reinforcement structures tailored specifically to the metallurgical demands of each workpiece.",
  },
  {
    title: "Technical Selection Support",
    description:
      "Guidance in selecting wheel diameters, grit ratings, and bond hardness for specific metal alloys, tools, and operating speeds.",
  },
  {
    title: "B2B Enquiry & Supply Support",
    description:
      "Responsive communication for wholesale requirements, recurring workshop orders, and custom specification requests.",
  },
];
