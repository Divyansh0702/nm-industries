import type { Product } from "@/types";

/**
 * NM Industries Comprehensive Catalogue Products
 * Factual, structured entries associated with the 3 product brand families:
 * - Dura-Kut (Cutting)
 * - Dura-Shine (Flap Discs, Surface Conditioning, Polishing, Sanding)
 * - PreAb (Grinding, Non-Woven, Specialised)
 */
export const products: Product[] = [
  // ============================================
  // Dura-Kut: Cutting Wheels
  // ============================================
  {
    id: "dk-cutoff-inox",
    slug: "dura-kut-extra-thin-inox-cutting-wheel",
    name: "Dura-Kut Extra-Thin INOX Cutting Wheel",
    brand: "Dura-Kut",
    category: "Cutting Wheels",
    categorySlug: "cutting-wheels",
    productType: "Thin Cut-Off Wheel",
    shortDescription:
      "Formulated for fast, burr-free cuts on stainless steel sheets, pipes, and profiles with reduced heat generation.",
    description:
      "Dura-Kut Extra-Thin INOX wheels are engineered specifically for high-speed cutting of austenitic stainless steel, sheet metals, and thin-walled pipes. Manufactured free of iron, sulfur, and chlorine (< 0.1% Fe+S+Cl) to prevent rust contamination.",
    image: "/images/product-inox-cutting.jpg",
    featured: true,
    badge: "Fast Cutting",
    applications: [
      "Stainless steel (INOX) pipe & sheet cutting",
      "Thin-wall tube and channel sectioning",
      "Burr-free sheet metal squaring",
    ],
  },
  {
    id: "dk-chopsaw-wheel",
    slug: "dura-kut-industrial-chopsaw-cutting-wheel",
    name: "Dura-Kut Industrial Chopsaw Cutting Wheel",
    brand: "Dura-Kut",
    category: "Cutting Wheels",
    categorySlug: "cutting-wheels",
    productType: "Stationary Chopsaw",
    shortDescription:
      "Stationary chopsaw wheel engineered for cutting structural steel sections, rebar, angle iron, and solid bar stock.",
    description:
      "Built with dual high-tensile fiberglass reinforcement grids for heavy chop saw operations. Delivers straight, true cuts through structural I-beams, solid round bar, and heavy fabrication metal stock with controlled wheel breakdown.",
    image: "/images/product-chopsaw.jpg",
    featured: true,
    badge: "Stationary Cut",
    applications: [
      "Structural steel beam & angle iron cutting",
      "Rebar and reinforcing rod sectioning",
      "Solid carbon steel bar stock cutting",
    ],
  },
  {
    id: "dk-general-steel-cutoff",
    slug: "dura-kut-general-steel-cutting-wheel",
    name: "Dura-Kut General Steel Cutting Wheel",
    brand: "Dura-Kut",
    category: "Cutting Wheels",
    categorySlug: "cutting-wheels",
    productType: "Angle Grinder Cut-Off",
    shortDescription:
      "Versatile general-purpose cut-off wheel for high-volume structural fabrication and mild steel cutting.",
    description:
      "Engineered with premium aluminum oxide grain and resilient resinoid bonding for aggressive cutting action on mild steels, structural iron, and job site fabrication tasks.",
    image: "/images/category-cutting-wheels.jpg",
    featured: false,
    badge: "All-Steel Cut",
    applications: [
      "Mild steel plate and bracket cutting",
      "General workshop metal sectioning",
      "On-site repair and steel erection",
    ],
  },
  {
    id: "dk-pipeline-cutoff",
    slug: "dura-kut-pipeline-cut-off-wheel",
    name: "Dura-Kut Heavy Pipeline Cut-Off Wheel",
    brand: "Dura-Kut",
    category: "Cutting Wheels",
    categorySlug: "cutting-wheels",
    productType: "Pipe & Tube",
    shortDescription:
      "Heavy-duty pipe cut-off disc designed for clean bevel squaring on thick-wall oil, gas, and industrial piping.",
    description:
      "Specifically developed for pipeline contractors and pressure vessel fabricators. Maintains lateral rigidity during deep pipe wall penetration without pinching.",
    image: "/images/hero-industrial.jpg",
    featured: false,
    badge: "Pipeline Spec",
    applications: [
      "Industrial pipeline cut-off and sizing",
      "Pressure vessel nozzle trimming",
      "Heavy wall carbon pipe cut-offs",
    ],
  },

  // ============================================
  // Dura-Shine: Flap Discs, Surface Conditioning, Polishing, Sanding
  // ============================================
  {
    id: "ds-flap-disc-zirconia",
    slug: "dura-shine-zirconia-abrasive-flap-disc",
    name: "Dura-Shine Zirconia Abrasive Flap Disc",
    brand: "Dura-Shine",
    category: "Flap Discs",
    categorySlug: "flap-discs",
    productType: "Zirconia Flap Disc",
    shortDescription:
      "High-density angled flap disc delivering uniform stock removal, weld blending, and edge chamfering on carbon and stainless metals.",
    description:
      "Dura-Shine Type 29 conical flap discs utilize premium self-sharpening zirconia alumina cloth flaps over reinforced fiberglass backing. Provides fast cutting action while blending welds in a single smooth operation.",
    image: "/images/product-zirconia-flap.jpg",
    featured: true,
    badge: "Heavy Stock Removal",
    applications: [
      "Weld seam blending and dressing",
      "Edge chamfering and deburring",
      "Carbon steel and stainless fabrication",
    ],
  },
  {
    id: "ds-ceramic-flap-disc",
    slug: "dura-shine-ceramic-grain-flap-disc",
    name: "Dura-Shine Ceramic Grain Flap Disc",
    brand: "Dura-Shine",
    category: "Flap Discs",
    categorySlug: "flap-discs",
    productType: "Ceramic Flap Disc",
    shortDescription:
      "Micro-fracturing ceramic grain disc designed for cooler grinding temperatures and maximum cut rate on tough alloys.",
    description:
      "Engineered for heat-sensitive metals such as stainless steel, titanium, and nickel alloys. The top-size grinding aid prevents thermal loading and blue discoloration.",
    image: "/images/category-flap-discs.jpg",
    featured: false,
    badge: "Cool Grinding",
    applications: [
      "Exotic alloy and stainless weld leveling",
      "Aerospace and food-grade metal prep",
      "High-pressure production blending",
    ],
  },
  {
    id: "ds-surface-cond",
    slug: "dura-shine-surface-conditioning-disc",
    name: "Dura-Shine Surface Conditioning Disc",
    brand: "Dura-Shine",
    category: "Surface Conditioning Products",
    categorySlug: "surface-conditioning",
    productType: "Surface Conditioning",
    shortDescription:
      "Hook-and-loop non-woven disc for cleaning oxidation, blending scratch patterns, and producing uniform satin finishes.",
    description:
      "Open three-dimensional nylon web disc impregnated with abrasive grain. Ideal for surface blending, light deburring, scale stripping, and decorative finish conditioning without altering workpiece geometry.",
    image: "/images/product-surface-cond.jpg",
    featured: true,
    badge: "Satin Finish",
    applications: [
      "Heat tint and oxidation removal",
      "Stainless steel scratch pattern blending",
      "Pre-paint and pre-coating surface preparation",
    ],
  },
  {
    id: "ds-conditioning-belt",
    slug: "dura-shine-non-woven-conditioning-belts",
    name: "Dura-Shine Non-Woven Conditioning Belts",
    brand: "Dura-Shine",
    category: "Surface Conditioning Products",
    categorySlug: "surface-conditioning",
    productType: "Abrasive Belt",
    shortDescription:
      "Flexible surface conditioning belts for handheld tube grinders and bench sanders finishing metal handrails and tubing.",
    description:
      "Reinforced non-woven backing designed for seamless blending on cylindrical workpieces, structural pipe handrails, and sanitary stainless equipment.",
    image: "/images/category-non-woven-abrasives.jpg",
    featured: false,
    badge: "Tube Finishing",
    applications: [
      "Stainless handrail and tube graining",
      "Curved surface deburring and blending",
      "Sanitary pipe seam finishing",
    ],
  },
  {
    id: "ds-felt-polishing-wheel",
    slug: "dura-shine-premium-felt-polishing-wheel",
    name: "Dura-Shine Premium Felt Polishing Wheel",
    brand: "Dura-Shine",
    category: "Polishing Products",
    categorySlug: "polishing-products",
    productType: "Felt Polishing",
    shortDescription:
      "High-density wool felt wheel for buffing compounds, producing mirror finishes on stainless steel, aluminum, and brass.",
    description:
      "Manufactured with 100% pure wool felt of uniform density. Holds polishing compounds effectively to deliver streak-free, mirror-gloss surface results on decorative and sanitary metalwork.",
    image: "/images/category-polishing-products.jpg",
    featured: true,
    badge: "Mirror Polish",
    applications: [
      "Mirror finishing on architectural metal",
      "Pharmaceutical and dairy tank polishing",
      "Mold and die mirror buffing",
    ],
  },
  {
    id: "ds-felt-bobs-set",
    slug: "dura-shine-mounted-felt-polishing-bobs",
    name: "Dura-Shine Mounted Felt Polishing Bobs",
    brand: "Dura-Shine",
    category: "Polishing Products",
    categorySlug: "polishing-products",
    productType: "Precision Felt Bob",
    shortDescription:
      "Spindle-mounted cylindrical and conical felt bobs for die grinders polishing tight internal bores and cavities.",
    description:
      "Precision-centered mounted felt points balanced for vibration-free rotation in high-speed die grinders and flexible shaft tools during fine contour finishing.",
    image: "/images/category-polishing-products.jpg",
    featured: false,
    badge: "Precision Bob",
    applications: [
      "Internal pipe bore polishing",
      "Die and mold cavity finishing",
      "Intricate metal restoration",
    ],
  },
  {
    id: "ds-resin-fiber-disc",
    slug: "dura-shine-heavy-resin-fiber-sanding-disc",
    name: "Dura-Shine Heavy Resin-Fiber Sanding Disc",
    brand: "Dura-Shine",
    category: "Sanding Discs",
    categorySlug: "sanding-discs",
    productType: "Resin Fiber Disc",
    shortDescription:
      "Vulcanized fiber-backed sanding disc for aggressive weld leveling, mill scale stripping, and plate beveling.",
    description:
      "Multi-resin bonded grain over a rigid vulcanized fiber backing plate. Provides heavy downward bite and heat resistance for rough surface preparation on angle grinders.",
    image: "/images/category-sanding-discs.jpg",
    featured: false,
    badge: "Aggressive Bite",
    applications: [
      "Heavy weld leveling on structural steel",
      "Mill scale and rust removal",
      "Plate edge chamfering before welding",
    ],
  },
  {
    id: "ds-velcro-sanding-discs",
    slug: "dura-shine-hook-and-loop-sanding-discs",
    name: "Dura-Shine Hook & Loop Sanding Discs",
    brand: "Dura-Shine",
    category: "Sanding Discs",
    categorySlug: "sanding-discs",
    productType: "Hook & Loop Disc",
    shortDescription:
      "Quick-change velcro abrasive discs for random orbital sanders finishing automotive body panels and sheet metal.",
    description:
      "Stearate-coated aluminum oxide grain disc with anti-clogging open coat formulation for smooth, scratch-free feathered sanding on body panels and fabricated enclosures.",
    image: "/images/category-sanding-discs.jpg",
    featured: false,
    badge: "Anti-Clog",
    applications: [
      "Automotive body panel feathering",
      "Sheet metal enclosure paint prep",
      "Wood and composite surface leveling",
    ],
  },

  // ============================================
  // PreAb: Grinding Wheels, Non-Woven, Specialised
  // ============================================
  {
    id: "pa-grind-wheel-hd",
    slug: "preab-depressed-center-grinding-wheel",
    name: "PreAb Depressed Center Grinding Wheel",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Depressed Center Grinding",
    shortDescription:
      "Reinforced industrial grinding wheel designed for rough grinding, root-pass weld cleaning, and foundry snagging.",
    description:
      "PreAb Type 27 depressed-center grinding wheels deliver high stock-removal efficiency under demanding workshop conditions. Triple fiberglass mesh reinforcement ensures operator safety and vibration damping.",
    image: "/images/product-hd-grinding.jpg",
    featured: true,
    badge: "Reinforced Bond",
    applications: [
      "Weld bead dressing and stock removal",
      "Root pass slag grinding in pipe joints",
      "Heavy steel fabrication and snagging",
    ],
  },
  {
    id: "pa-pipeline-grinding-wheel",
    slug: "preab-pipeline-beveling-grinding-wheel",
    name: "PreAb Heavy Pipeline Beveling Grinding Wheel",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Pipeline Grinding",
    shortDescription:
      "Narrow-profile grinding disc engineered for joint preparation, root-pass cleaning, and pipe bevel facing.",
    description:
      "Formulated for high resistance to edge wear during acute-angle grinding. Designed for professional pipeline welders facing root passes and hot-pass weld preparation.",
    image: "/images/category-grinding-wheels.jpg",
    featured: false,
    badge: "Root Pass Spec",
    applications: [
      "Pipeline root pass cleaning",
      "Weld joint beveling and facing",
      "Pipe trench maintenance grinding",
    ],
  },
  {
    id: "pa-foundry-snagging-wheel",
    slug: "preab-high-load-foundry-snagging-wheel",
    name: "PreAb High-Load Foundry Snagging Wheel",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Foundry Snagging",
    shortDescription:
      "Heavy-duty snagging wheel built for foundry castings, gate removal, and rough dressing of cast iron and steel.",
    description:
      "High-density resinoid bond with zirconium-aluminum oxide blend engineered to resist wheel breakdown against abrasive casting sand and hard casting nodules.",
    image: "/images/category-grinding-wheels.jpg",
    featured: false,
    badge: "Heavy Snagging",
    applications: [
      "Foundry gate and riser removal",
      "Cast iron and steel casting cleanup",
      "Flame-cut edge snagging on heavy plate",
    ],
  },
  {
    id: "pa-hand-pads",
    slug: "preab-industrial-non-woven-hand-pads",
    name: "PreAb Industrial Non-Woven Hand Pads",
    brand: "PreAb",
    category: "Non-Woven Abrasives",
    categorySlug: "non-woven-abrasives",
    productType: "Hand Finishing Pad",
    shortDescription:
      "Durable three-dimensional synthetic fiber pads for manual deburring, light rust removal, and surface preparation.",
    description:
      "Tear-resistant synthetic fiber mesh impregnated with abrasive mineral grain. Highly flexible for conforming to intricate corners, machined grooves, and manual scuffing without rusting or splintering.",
    image: "/images/product-hand-pads.jpg",
    featured: true,
    badge: "Manual Finishing",
    applications: [
      "Manual deburring of machined parts",
      "Surface rust and oxidation scuffing",
      "Pre-paint keying on metals and plastics",
    ],
  },
  {
    id: "pa-unitized-wheel",
    slug: "preab-unitized-deburring-and-finishing-wheel",
    name: "PreAb Unitized Deburring & Finishing Wheel",
    brand: "PreAb",
    category: "Non-Woven Abrasives",
    categorySlug: "non-woven-abrasives",
    productType: "Unitized Wheel",
    shortDescription:
      "Compressed non-woven wheel for precision edge radiusing, deburring machined parts, and uniform blending.",
    description:
      "Compressed layers of non-woven web with uniform grain distribution. Holds a true edge for precision deburring on turbine blades, gears, and close-tolerance machined components.",
    image: "/images/category-non-woven-abrasives.jpg",
    featured: false,
    badge: "Edge Deburring",
    applications: [
      "Precision machined part deburring",
      "Edge radiusing and chamfer blending",
      "Turbine blade and gear finishing",
    ],
  },
  {
    id: "pa-mounted-points",
    slug: "preab-vitrified-mounted-abrasive-points",
    name: "PreAb Vitrified Mounted Abrasive Points",
    brand: "PreAb",
    category: "Specialised Abrasives",
    categorySlug: "specialised-abrasives",
    productType: "Mounted Points",
    shortDescription:
      "Shank-mounted vitrified abrasive stones for internal contour grinding, tool & die sharpening, and weld repair.",
    description:
      "Precision-trued mounted stones on hardened steel shanks. Ideal for high-speed internal grinding, deburring drilled cross-holes, and dressing hard tool steels.",
    image: "/images/category-specialised-abrasives.jpg",
    featured: false,
    badge: "Toolroom Spec",
    applications: [
      "Tool and die internal contouring",
      "Drilled cross-hole deburring",
      "Weld repair in confined cavities",
    ],
  },
  {
    id: "pa-carbide-burrs",
    slug: "preab-double-cut-tungsten-carbide-burrs",
    name: "PreAb Double-Cut Tungsten Carbide Burrs",
    brand: "PreAb",
    category: "Specialised Abrasives",
    categorySlug: "specialised-abrasives",
    productType: "Carbide Rotary Burr",
    shortDescription:
      "Solid micro-grain tungsten carbide rotary burrs with double-cut flutes for rapid metal removal and smooth control.",
    description:
      "Manufactured with precision diamond-ground fluting for chatter-free cutting on hardened steels, cast iron, and weld seams in pneumatic and electric die grinders.",
    image: "/images/category-specialised-abrasives.jpg",
    featured: false,
    badge: "Double-Cut Flute",
    applications: [
      "Weld root slag clean-out and contouring",
      "Porting and deburring cast manifolds",
      "Die and mold cavity shaping",
    ],
  },
];

/**
 * Featured products subset (used on homepage)
 */
export const featuredProducts: Product[] = products.filter((p) => p.featured);

/**
 * Helpers for data querying
 */
export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsByBrand(brand: string): Product[] {
  return products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
}
