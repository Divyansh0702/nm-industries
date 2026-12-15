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
  // Cutting Wheels
  // ============================================
  {
    id: "dk-plus-super-thin-cutting-wheels",
    slug: "durakut-plus-super-thin-cutting-wheels-type41",
    name: "Dura-Kut Plus Super Thin Cutting Wheels (Type 41)",
    brand: "Dura-Kut",
    category: "Cutting Wheels",
    categorySlug: "cutting-wheels",
    productType: "Thin Cutting Wheel",
    shortDescription:
      "Ultra-thin cutting wheel for high-speed angle grinder applications on stainless steel, thin-wall tube, and sheet metal.",
    description:
      "Dura-Kut Plus Type 41 wheels are engineered with premium aluminum oxide grain and a high-strength resinoid bond for aggressive cutting action. Ideal for thin-wall tube, sheet metal, and stainless steel fabrication.",
    image: "/images/Cutting%20Wheels/durakut_plus_super_thin_cutting_wheels_type41.png",
    featured: true,
    badge: "Fast Cutting",
    applications: [
      "Thin-wall tube and pipe cutting",
      "Stainless steel sheet and profile cutting",
      "Sheet metal squaring",
    ],
  },
  {
    id: "dk-plus-depressed-centre-wheel",
    slug: "durakut-plus-depressed-centre-wheel-type27",
    name: "Dura-Kut Plus Depressed Centre Wheel (Type 27)",
    brand: "Dura-Kut",
    category: "Cutting Wheels",
    categorySlug: "cutting-wheels",
    productType: "Depressed Center Cutting Wheel",
    shortDescription:
      "Heavy-duty cutting wheel for chop saws and angle grinders delivering straight, true cuts on structural steel and fabrication stock.",
    description:
      "Dura-Kut Plus Type 27 wheels are reinforced with fiberglass mesh for high lateral rigidity during deep cuts on structural steel, angle iron, and rebar. Ideal for chop saws and stationary cut-off applications.",
    image: "/images/Cutting%20Wheels/durakut_plus_depressed_centre_wheel_type27.png",
    featured: true,
    badge: "Structural Steel",
    applications: [
      "Structural steel and angle iron cutting",
      "Rebar and reinforcing rod sectioning",
      "Solid carbon steel bar stock cutting",
    ],
  },
  {
    id: "dk-advantage-cutting-wheels",
    slug: "durakut-advantage-cutting-wheels",
    name: "Durakut Advantage General Steel Cut-Off Wheels",
    brand: "Dura-Kut",
    category: "Cutting Wheels",
    categorySlug: "cutting-wheels",
    productType: "General Purpose Cut-Off Wheel",
    shortDescription:
      "General-purpose cut-off wheel for mild steel, structural iron, and on-site fabrication tasks.",
    description:
      "Durakut Advantage wheels are designed for general workshop and field cutting applications. They provide a balance of cutting speed and wheel life for mild steel and structural iron.",
    image: "/images/Cutting%20Wheels/durakut_advantage_cutting_wheels.png",
    featured: false,
    badge: "General Purpose",
    applications: [
      "Mild steel and structural iron cutting",
      "On-site fabrication and maintenance",
      "General workshop cut-off tasks",
    ],
  },
  {
    id: "dk-professional-cutting-wheels",
    slug: "durakut-professional-cutting-wheels",
    name: "Durakut Professional Cutting Wheels",
    brand: "Dura-Kut",
    category: "Cutting Wheels",
    categorySlug: "cutting-wheels",
    productType: "Professional Disc",
    shortDescription:
      "Heavy-duty pipe cut-off disc designed for clean bevel squaring on thick-wall oil, gas, and industrial piping.",
    description:
      "Specifically developed for pipeline contractors and pressure vessel fabricators. Maintains lateral rigidity during deep pipe wall penetration without pinching.",
    image: "/images/Cutting%20Wheels/durakut_professional_cutting_wheels.png",
    featured: false,
    badge: "Industrial Pipe",
    applications: [
      "Industrial pipeline cut-off and sizing",
      "Pressure vessel nozzle trimming",
      "Heavy wall carbon pipe cut-offs",
    ],
  },
  {
    id: "dk-super-thin-cutting-wheels-type41",
    slug: "durakut-super-thin-cutting-wheels-type41",
    name: "Durakut Super Thin Cutting Wheels (Type41)",
    brand: "Dura-Kut",
    category: "Cutting Wheels",
    categorySlug: "cutting-wheels",
    productType: "Thin Cutting Wheel",
    shortDescription:
      "Ultra-thin cutting wheel for high-speed angle grinder applications on stainless steel, thin-wall tube, and sheet metal.",
    description:
      "Dura-Kut Super Thin Type 41 wheels are engineered with premium aluminum oxide grain and a high-strength resinoid bond for aggressive cutting action. Ideal for thin-wall tube, sheet metal, and stainless steel fabrication.",
    image: "/images/Cutting%20Wheels/durakut_super_thin_cutting_wheels_type41.png",
    featured: false,
    badge: "Fast Cutting",
    applications: [
      "Thin-wall tube and pipe cutting",
      "Sheet metal cutting",
      "Stainless steel fabrication",
    ],
  },
  {
    id: "pa-hypodermic-needle-super-thin-cutting-wheels",
    slug: "preab-hypodermic-needle-super-thin-cutting-wheels",
    name: "PreAb Hypodermic Needle Super Thin Cutting Wheels",
    brand: "PreAb",
    category: "Cutting Wheels",
    categorySlug: "cutting-wheels",
    productType: "Hypodermic Needle Cutting Wheel",
    shortDescription:
      "Ultra-thin cutting wheel for precision cutting of hypodermic needles, medical tubing, and fine stainless steel components.",
    description:
      "PreAb Hypodermic Needle Super Thin Cutting Wheels are designed for high-speed precision cutting applications in medical device manufacturing. The wheels provide clean cuts with minimal burr formation on delicate stainless steel and medical-grade alloys.",
    image: "/images/Cutting%20Wheels/preab_hypodermic_needle_super_thin_cutting_wheels.png",
    featured: false,
    badge: "Precision Cutting",
    applications: [
      "Hypodermic needle cutting and trimming",
      "Medical tubing processing",
      "Fine stainless steel component cutting",
    ],
  },



  // ============================================
  // Flap Discs
  // ============================================
  {
    id: "dk-gold-plastic-backing-flap-disc",
    slug: "durakut-gold-plastic-backing-flap-disc",
    name: "Dura-Kut Gold Plastic Backing Flap Disc",
    brand: "Dura-Kut",
    category: "Flap Discs",
    categorySlug: "flap-discs",
    productType: "Plastic Backing Flap Disc",
    shortDescription:
      "Dura-Kut Gold flap discs with plastic backing plate for fast stock removal and smooth weld blending on carbon steel and stainless alloys.",
    description:
      "Plastic backing plate flap disc engineered for high-speed angle grinder applications. Ideal for weld seam blending, edge chamfering, and deburring on carbon steel and stainless steel fabrication.",
    image: "/images/Flap%20Discs/durakut_gold_plastic_backing_flap_disc.png",
    featured: true,
    badge: "Fast Stock Removal",
    applications: [
      "Weld seam blending and finishing",
      "Edge chamfering and deburring",
      "Carbon steel and stainless steel fabrication",
    ],
  },
  {
    id: "dk-metal-backing-flap-disc",
    slug: "durakut-metal-backing-flap-disc",
    name: "Dura-Kut Metal Backing Flap Disc",
    brand: "Dura-Kut",
    category: "Flap Discs",
    categorySlug: "flap-discs",
    productType: "Metal Backing Flap Disc",
    shortDescription:
      "Dura-Kut flap discs with metal backing plate for heat-sensitive metals such as stainless steel, titanium, and nickel alloys.",
    description:
      "Metal backing plate flap disc engineered for high-speed angle grinder applications. Ideal for exotic alloy weld leveling, aerospace metal prep, and high-pressure production blending.",
    image: "/images/Flap%20Discs/durakut_metal_backing_flap_disc.png",
    featured: false,
    badge: "Heat-Sensitive Metals",
    applications: [
      "Exotic alloy weld leveling and blending",
      "Aerospace and food-grade metal prep",
      "High-pressure production blending",
    ],
  },
  {
    id: "dk-plus-flap-disc",
    slug: "durakut-plus-flap-disc",
    name: "Dura-Kut Plus Flap Disc",
    brand: "Dura-Kut",
    category: "Flap Discs",
    categorySlug: "flap-discs",
    productType: "Plus Flap Disc",
    shortDescription:
      "Open three-dimensional nylon web disc impregnated with abrasive grain. Ideal for surface blending, light deburring, scale stripping, and decorative finish conditioning without altering workpiece geometry.",
    description:
      "Dura-Kut Plus Flap Discs are engineered for high-speed angle grinder applications. The open nylon web structure allows for heat dissipation and reduced loading, making it suitable for stainless steel, aluminum, and other metals requiring a satin finish.",
    image: "/images/Flap%20Discs/durakut_plus_flap_disc.png",
    featured: true,
    badge: "Decorative Finish",
    applications: [
      "Surface blending and light deburring",
      "Scale stripping and satin finish conditioning",
      "Stainless steel and aluminum surface prep",
    ],
  },
  {
    id: "dk-sander-flap-disc",
    slug: "durakut-sander-flap-disc",
    name: "Dura-Kut Sander Flap Disc",
    brand: "Dura-Kut",
    category: "Flap Discs",
    categorySlug: "flap-discs",
    productType: "Sander Flap Disc",
    shortDescription:
      "High-performance flap disc with open nylon web structure for aggressive stock removal and surface blending on stainless steel, aluminum, and mild steel.",
    description:
      "Dura-Kut Sander Flap Discs are designed for high-speed angle grinder applications. The open nylon web structure allows for heat dissipation and reduced loading, making it suitable for weld seam blending, edge chamfering, and surface finishing on a variety of metals.",
    image: "/images/Flap%20Discs/durakut_sander_flap_disc.png",
    featured: false,
    badge: "Aggressive Stock Removal",
    applications: [
      "Weld seam blending and finishing",
      "Edge chamfering and surface finishing",
      "Aggressive stock removal on various metals",
    ],
  },
  {
    id: "durakut_semi_flexible_flap_disc",
    slug: "dura-kut-semi-flexible-flap-disc",
    name: "Dura-Kut Semi-Flexible Flap Disc",
    brand: "Dura-Kut",
    category: "Flap Discs",
    categorySlug: "flap-discs",
    productType: "Semi-Flexible Flap Disc",
    shortDescription:
      "Semi-flexible flap disc with a balance of durability and flexibility for versatile surface finishing applications.",
    description:
      "Dura-Kut Semi-Flexible Flap Discs offer a balance of durability and flexibility, making them suitable for a wide range of surface finishing tasks on various materials.",
    image: "/images/Flap%20Discs/durakut_semi_flexible_flap_disc.png",
    featured: false,
    badge: "Versatile Finishing",
    applications: [
      "General surface finishing",
      "Light deburring and blending",
      "Versatile use on different materials",
    ],
  },
  {
    id: "durakut_vertical_flap_disc",
    slug: "dura-kut-vertical-flap-disc",
    name: "Dura-Kut Vertical Flap Disc",
    brand: "Dura-Kut",
    category: "Flap Discs",
    categorySlug: "flap-discs",
    productType: "Vertical Flap Disc",
    shortDescription:
      "Vertical flap disc designed for precise surface finishing in tight spaces.",
    description:
      "Dura-Kut Vertical Flap Discs are engineered for precise surface finishing in tight spaces and hard-to-reach areas.",
    image: "/images/Flap%20Discs/durakut_vertical_flap_disc.png",
    featured: false,
    badge: "Precision Finishing",
    applications: [
      "Tight space finishing",
      "Precision surface work",
      "Hard-to-reach area applications",
    ],
  },
  {
    id: "dk-ceramic-coated-velcro-flim-disc",
    slug: "dura-kut-ceramic-coated-velcro-flim-disc",
    name: "Dura-Kut Ceramic Coated Velcro Flim Disc",
    brand: "Dura-Kut",
    category: "Flap Discs",
    categorySlug: "flap-discs",
    productType: "Ceramic Coated Velcro Flim Disc",
    shortDescription:
      "Ceramic coated velcro flim disc for high-performance surface conditioning and finishing on stainless steel, aluminum, and other metals.",
    description:
      "Dura-Kut Ceramic Coated Velcro Flim Discs are designed for high-speed angle grinder applications. The ceramic coating provides enhanced cutting performance and durability, making it suitable for weld seam blending, edge chamfering, and surface finishing on a variety of metals.",
    image: "/images/Flap%20Discs/durakut_cermaic_coated_velcro_flim_disc.png",
    featured: false,
    badge: "High-Performance Finishing",
    applications: [
      "Weld seam blending and finishing",
      "Edge chamfering",
      "Surface finishing on various metals",
    ],
  },
  
  

  // ============================================
  // PreAb: Grinding Wheels, Non-Woven, Specialised
  // ============================================
  {
    id: "pa-hybrid-grinding-wheels",
    slug: "durakut-hybrid-grinding-wheels",
    name: "Dura-Kut Hybrid Grinding Wheels",
    brand: "Dura-Kut",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Hybrid Grinding",
    shortDescription:
      "High-performance grinding wheels engineered for rapid stock removal and long service life on carbon steel and stainless alloys.",
    description:
      "Hybrid resin-bonded grinding wheels with a proprietary blend of aluminum oxide and zirconia grains. Designed for weld seam dressing, root pass cleaning, and heavy fabrication grinding.",
    image: "/images/Grinding%20Wheels/durakut_hybrid_grinding_wheels.png",
    featured: true,
    badge: "Heavy Duty",
    applications: [
      "Weld seam dressing and blending",
      "Root pass cleaning",
      "Heavy fabrication grinding",
    ],
  },
  {
    id: "pa-carbide-grinding-wheels",
    slug: "preab-carbide-grinding-wheels",
    name: "PreAb Carbide Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Carbide Grinding",
    shortDescription:
      "Formulated for high resistance to edge wear during acute-angle grinding. Designed for professional pipeline welders facing root passes and hot-pass weld preparation.",
    description:
      "Premium aluminum oxide and silicon carbide blend engineered for high-speed grinding on carbon steel, stainless steel, and alloy steels. Ideal for root pass cleaning, weld joint beveling, and pipe trench maintenance.",
    image: "/images/Grinding%20Wheels/preab_carbide_grinding_wheels.png",
    featured: false,
    badge: "Pipeline Welding",
    applications: [
      "Root pass cleaning and weld preparation",
      "Pipe beveling and edge dressing",
      "Trench and field weld maintenance",
    ],
  },
  {
    id: "pa-centreless-grinding-wheels",
    slug: "preab-centreless-grinding-wheels",
    name: "PreAb Centreless Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Centerless Grinding",
    shortDescription:
      "Precision-engineered grinding wheels for centerless grinding applications on cylindrical components, shafts, and precision rods.",
    description:
      "High-density vitrified bonded wheels with uniform grain distribution for consistent surface finish and dimensional accuracy. Ideal for high-volume production of precision components.",
    image: "/images/Grinding%20Wheels/preab_centreless_grinding_wheels.png",
    featured: false,
    badge: "Precision Grinding",
    applications: [
      "Centerless grinding of cylindrical components",
      "Grinding of shafts and precision rods",
      "High-volume production finishing",
    ],
  },
  {
    id: "pa-crankshaft-grinding-wheels",
    slug: "preab-crankshaft-grinding-wheels",
    name: "PreAb Crankshaft Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Crankshaft Grinding",
    shortDescription:
      "Specialized grinding wheels for high-precision crankshaft finishing, ensuring optimal surface finish and dimensional accuracy.",
    description:
      "Engineered with premium abrasive grains and a vitrified bond for consistent performance. Ideal for automotive and industrial crankshaft manufacturing and refurbishment.",
    image: "/images/Grinding%20Wheels/preab_crankshaft_grinding_wheels.png",
    featured: true,
    badge: "Crankshaft Precision",
    applications: [
      "High-precision crankshaft finishing",
      "Automotive and industrial crankshaft manufacturing",
      "Crankshaft refurbishment",
    ],
  },
  {
    id: "pa-cylindrical-grinding-wheels",
    slug: "preab-cylindrical-grinding-wheels",
    name: "PreAb Cylindrical Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Cylindrical Grinding",
    shortDescription:
      "Precision-engineered grinding wheels for cylindrical grinding applications, providing superior surface finish and dimensional accuracy.",
    description:
      "High-performance vitrified bonded wheels with optimized grain structure for consistent cutting action. Suitable for a wide range of cylindrical components in automotive, aerospace, and industrial applications.",
    image: "/images/Grinding%20Wheels/preab_cylindrical_grinding_wheels.png",
    featured: false,
    badge: "Cylindrical Precision",
    applications: [
      "Cylindrical grinding of shafts and rods",
      "Surface finishing of automotive components",
      "Precision grinding in aerospace and industrial applications",
    ],
  },
  {
    id: "pa-disc-grinding-wheels",
    slug: "preab-disc-grinding-wheels",
    name: "PreAb Disc Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Disc Grinding",
    shortDescription:
      "Disc grinding wheels for high-precision surface finishing and material removal.",
    description:
      "Precision-trued mounted stones on hardened steel shanks. Ideal for high-speed internal grinding, deburring drilled cross-holes, and dressing hard tool steels.",
    image: "/images/Grinding%20Wheels/preab_disc_grinding_wheels.png",
    featured: false,
    badge: "Mounted Stone",
    applications: [
      "Internal grinding of drilled holes",
      "Deburring of cross-holes",
      "Dressing of hard tool steels",
    ],
  },
  {
    id: "pa-hypodermic-needle-grinding-wheels",
    slug: "preab-hypodermic-needle-grinding-wheels",
    name: "PreAb Hypodermic Needle Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Hypodermic Needle Grinding",
    shortDescription:
      "Ultra-fine grinding wheels for precision shaping and finishing of hypodermic needles, medical tubing, and delicate stainless steel components.",
    description:
      "PreAb Hypodermic Needle Grinding Wheels are designed for high-precision applications in medical device manufacturing. They provide smooth finishes and maintain tight tolerances on delicate stainless steel and medical-grade alloys.",
    image: "/images/Grinding%20Wheels/preab_hypodermic_needle_grinding_wheels.png",
    featured: false,
    badge: "Precision Grinding",
    applications: [
      "Hypodermic needle shaping and finishing",
      "Medical tubing processing",
      "Delicate stainless steel component finishing",
    ],
  },
  {
    id: "pa-internal-bore-grinding-wheels",
    slug: "preab-internal-bore-grinding-wheels",
    name: "PreAb Internal Bore Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Internal Bore Grinding",
    shortDescription:
      "Precision grinding wheels for internal bore finishing, ensuring smooth surfaces and tight tolerances in cylindrical components.",
    description:
      "Engineered for high-precision internal grinding applications, these wheels provide consistent performance and superior surface finish on a variety of materials, including stainless steel and alloy steels.",
    image: "/images/Grinding%20Wheels/preab_internal_bore_grinding_wheels.png",
    featured: false,
    badge: "Internal Precision",
    applications: [
      "Internal bore finishing of cylindrical components",
      "High-precision grinding in automotive and aerospace applications",
      "Surface finishing of stainless steel and alloy steels",
    ],
  },
  {
    id: "pa-resin-bonded-grinding-wheels",
    slug: "preab-resin-bonded-grinding-wheels",
    name: "PreAb Resin Bonded Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Resin Bonded Grinding",
    shortDescription:
      "High-performance resin bonded grinding wheels for aggressive material removal and surface finishing on a variety of metals.",
    description:
      "PreAb Resin Bonded Grinding Wheels are designed for heavy-duty grinding applications, providing excellent stock removal rates and long service life. Suitable for use on carbon steel, stainless steel, and alloy steels.",
    image: "/images/Grinding%20Wheels/preab_resin_bonded_grinding_wheels.png",
    featured: false,
    badge: "Heavy Duty",
    applications: [
      "Aggressive material removal on carbon and stainless steel",
      "Surface finishing on a variety of metals",
      "Heavy-duty grinding applications in industrial settings"
    ],
  },
  {
    id: "pa-roll-grinding-wheels",
    slug: "preab-roll-grinding-wheels",
    name: "PreAb Roll Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Roll Grinding",
    shortDescription:
      "Ultra-fine grinding wheels for precision shaping and finishing of hypodermic needles, medical tubing, and delicate stainless steel components.",
    description:
      "PreAb Roll Grinding Wheels are designed for high-precision applications in medical device manufacturing. They provide smooth finishes and maintain tight tolerances on delicate stainless steel and medical-grade alloys.",
    image: "/images/Grinding%20Wheels/preab_roll_grinding_wheels.png",
    featured: false,
    badge: "Precision Grinding",
    applications: [
      "Hypodermic needle shaping and finishing",
      "Medical tubing processing",
      "Delicate stainless steel component finishing",
    ],
  },
  {
    id: "pa-rubber-regulating-grinding-wheels",
    slug: "preab-rubber-regulating-grinding-wheels",
    name: "PreAb Rubber Regulating Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Rubber Regulating Grinding",
    shortDescription:
      "Ultra-fine grinding wheels for precision shaping and finishing of hypodermic needles, medical tubing, and delicate stainless steel components.",
    description:
      "PreAb Rubber Regulating Grinding Wheels are designed for high-precision applications in medical device manufacturing. They provide smooth finishes and maintain tight tolerances on delicate stainless steel and medical-grade alloys.",
    image: "/images/Grinding%20Wheels/preab_rubber_regulating_grinding_wheels.png",
    featured: false,
    badge: "Rubber Regulating",
    applications: [
      "Rubber regulating for precision grinding",
      "Medical tubing processing",
      "Delicate stainless steel component finishing",
    ],
  },
  {
    id: "pa-saw-gumming-grinding-wheels",
    slug: "preab-saw-gumming-grinding-wheels",
    name: "PreAb Saw Gumming Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Saw Gumming Grinding",
    shortDescription:
      "Ultra-fine grinding wheels for precision shaping and finishing of hypodermic needles, medical tubing, and delicate stainless steel components.",
    description:
      "PreAb Saw Gumming Grinding Wheels are designed for high-precision applications in medical device manufacturing. They provide smooth finishes and maintain tight tolerances on delicate stainless steel and medical-grade alloys.",
    image: "/images/Grinding%20Wheels/preab_saw_gumming_grinding_wheels.png",
    featured: false,
    badge: "Saw Gumming",
    applications: [
      "Saw gumming for precision grinding",
      "Medical tubing processing",
      "Delicate stainless steel component finishing",
    ],
  },
  {
    id: "pa-tool-room-grinding-wheels",
    slug: "preab-tool-room-grinding-wheels",
    name: "PreAb Tool Room Grinding Wheels",
    brand: "PreAb",
    category: "Grinding Wheels",
    categorySlug: "grinding-wheels",
    productType: "Tool Room Grinding",
    shortDescription:
      "Ultra-fine grinding wheels for precision shaping and finishing of hypodermic needles, medical tubing, and delicate stainless steel components.",
    description:
      "PreAb Tool Room Grinding Wheels are designed for high-precision applications in medical device manufacturing. They provide smooth finishes and maintain tight tolerances on delicate stainless steel and medical-grade alloys.",
    image: "/images/Grinding%20Wheels/preab_tool_room_grinding_wheels.png",
    featured: false,
    badge: "Tool Room",
    applications: [
      "Tool room grinding for precision applications",
      "Medical tubing processing",
      "Delicate stainless steel component finishing",
    ],
  },



  // ============================================
  // Polishing Products
  // ============================================
  {
    id: "pa-segments",
    slug: "preab-segments",
    name: "PreAb Segments",
    brand: "PreAb",
    category: "Polishing Products",
    categorySlug: "polishing-products",
    productType: "Polishing Segments",
    shortDescription:
      "PreAb Segments are designed for high-performance polishing and finishing applications on stainless steel, aluminum, and other metals.",
    description:
      "PreAb Segments provide consistent performance and superior surface finish. Ideal for use in conjunction with polishing wheels and buffs for achieving mirror-like finishes on a variety of metal surfaces.",
    image: "/images/Polishing%20Products/preab_segments.png",
    featured: false,
    badge: "Polishing Segments",
    applications: [
      "High-performance polishing on stainless steel and aluminum",
      "Surface finishing for decorative metalwork",
      "Achieving mirror-like finishes on various metals"
    ],
  },
  {
    id: "pa-polishing-compounds",
    slug: "preab-sharpening-polishing-stones",
    name: "PreAb Sharpening and Polishing Stones",
    brand: "PreAb",
    category: "Polishing Products",
    categorySlug: "polishing-products",
    productType: "Polishing Stones",
    shortDescription:
      "PreAb Sharpening and Polishing Stones are designed for precision sharpening and polishing of cutting tools, blades, and fine metal components.",
    description:
      "PreAb Sharpening and Polishing Stones provide consistent performance and superior surface finish. Ideal for use in tool rooms, workshops, and manufacturing environments for achieving sharp edges and polished surfaces on various metals.",
    image: "/images/Polishing%20Products/preab_sharpening_polishing_stones.png",
    featured: false,
    badge: "Polishing Stones",
    applications: [
      "Precision sharpening of cutting tools and blades",
      "Polishing of fine metal components",
      "Achieving sharp edges and polished surfaces on various metals"
    ],
  },
  {
    id: "ds-high-performance-unitized-matt-wheels",
    slug: "dura-shine-high-performance-unitized-matt-wheels",
    name: "Dura-Shine High Performance Unitized Matt Wheels",
    brand: "Dura-Shine",
    category: "Polishing Products",
    categorySlug: "polishing-products",
    productType: "Polishing Wheels",
    shortDescription:
      "Dura-Shine High Performance Unitized Matt Wheels are designed for high-speed polishing and finishing applications on stainless steel, aluminum, and other metals.",
    description:
      "Dura-Shine High Performance Unitized Matt Wheels provide consistent performance and superior surface finish. Ideal for use in conjunction with polishing compounds and buffs for achieving mirror-like finishes on a variety of metal surfaces.",
    image: "/images/Polishing%20Products/durahsine_high_performance_unitized_matt_wheels.png",
    featured: false,
    badge: "Polishing Wheels",
    applications: [
      "High-speed polishing on stainless steel and aluminum",
      "Surface finishing for decorative metalwork",
      "Achieving mirror-like finishes on various metals"
    ],
  },
  {
    id: "ds-non-woven-pads",
    slug: "dura-shine-non-woven-pads",
    name: "Dura-Shine Non-Woven Pads",
    brand: "Dura-Shine",
    category: "Polishing Products",
    categorySlug: "polishing-products",
    categories: [
      { name: "Polishing Products", slug: "polishing-products" },
      { name: "Non-Woven Abrasives", slug: "non-woven-abrasives" },
    ],
    productType: "Polishing Pads",
    shortDescription:
      "Dura-Shine Non-Woven Pads are designed for surface conditioning and polishing applications on stainless steel, aluminum, and other metals.",
    description:
      "Dura-Shine Non-Woven Pads provide consistent performance and superior surface finish. Ideal for use in conjunction with polishing compounds and buffs for achieving mirror-like finishes on a variety of metal surfaces.",
    image: "/images/Polishing%20Products/durashine_non_woven_pads.png",
    featured: false,
    badge: "Polishing Pads",
    applications: [
      "Surface conditioning on stainless steel and aluminum",
      "Polishing for decorative metalwork",
      "Achieving uniform finishes on various metals"
    ],
  },
  {
    id: "ds-non-woven-polishing-wheels",
    slug: "dura-shine-non-woven-polishing-wheels",
    name: "Dura-Shine Non-Woven Polishing Wheels",
    brand: "Dura-Shine",
    category: "Polishing Products",
    categorySlug: "polishing-products",
    categories: [
      { name: "Polishing Products", slug: "polishing-products" },
      { name: "Non-Woven Abrasives", slug: "non-woven-abrasives" },
    ],
    productType: "Polishing Wheels",
    shortDescription:
      "Dura-Shine Non-Woven Polishing Wheels are designed for high-performance polishing and finishing applications on stainless steel, aluminum, and other metals.",
    description:
      "Dura-Shine Non-Woven Polishing Wheels provide consistent performance and superior surface finish. Ideal for use in conjunction with polishing wheels and buffs for achieving mirror-like finishes on a variety of metal surfaces.",
    image: "/images/Polishing%20Products/durashine_non_woven_polishing_wheels.png",
    featured: false,
    badge: "Polishing Wheels",
    applications: [
      "High-performance polishing on stainless steel and aluminum",
      "Surface finishing for decorative metalwork",
      "Achieving mirror-like finishes on various metals"
    ],
  },



  // ============================================
  // Surface Conditioning Products
  // ============================================
  {
    id: "dk-latex-waterproof-paper",
    slug: "dura-kut-15-latex-waterproof-paper",
    name: "Dura-Kut-15 Latex Waterproof Paper",
    brand: "Dura-Kut",
    category: "Surface Conditioning Products",
    categorySlug: "surface-conditioning",
    productType: "Surface Conditioning Paper",
    shortDescription:
      "Dura-Kut-15 Latex Waterproof Paper is designed for high-performance surface conditioning and finishing applications on a variety of materials.",
    description:
      "Dura-Kut-15 Latex Waterproof Paper provides consistent performance and superior surface finish. Ideal for use in conjunction with various surface conditioning tools for achieving smooth, even finishes on a variety of materials.",
    image: "/images/Surface%20Conditioning%20Products/DK-15_latex_waterproof_paper.png",
    featured: false,
    badge: "Surface Conditioning Paper",
    applications: [
      "High-performance surface conditioning on a variety of materials",
      "Surface finishing for decorative applications",
      "Achieving smooth, even finishes on various substrates"
    ],
  },
  {
    id: "dk-waterproof-paper",
    slug: "dura-kut-310-waterproof-paper",
    name: "Dura-Kut-310 Waterproof Paper",
    brand: "Dura-Kut",
    category: "Surface Conditioning Products",
    categorySlug: "surface-conditioning",
    productType: "Surface Conditioning Paper",
    shortDescription:
      "Dura-Kut-310 Waterproof Paper is designed for high-performance surface conditioning and finishing applications on a variety of materials.",
    description:
      "Dura-Kut-310 Waterproof Paper provides consistent performance and superior surface finish. Ideal for use in conjunction with various surface conditioning tools for achieving smooth, even finishes on a variety of materials.",
    image: "/images/Surface%20Conditioning%20Products/DK-310_waterproof_paper.png",
    featured: false,
    badge: "Surface Conditioning Paper",
    applications: [
      "High-performance surface conditioning on a variety of materials",
      "Surface finishing for decorative applications",
      "Achieving smooth, even finishes on various substrates"
    ],
  },
  {
    id: "dk-electrocoated-aloxide-cloth-rolls",
    slug: "durakut-electrocoated-aloxide-cloth-rolls",
    name: "Dura-Kut Electrocoated Aloxide Cloth Rolls",
    brand: "Dura-Kut",
    category: "Surface Conditioning Products",
    categorySlug: "surface-conditioning",
    productType: "Surface Conditioning Cloth Rolls",
    shortDescription:
      "Dura-Kut Electrocoated Aloxide Cloth Rolls are designed for high-performance surface conditioning and finishing applications on a variety of materials.",
    description:
      "Dura-Kut Electrocoated Aloxide Cloth Rolls provide consistent performance and superior surface finish. Ideal for use in conjunction with various surface conditioning tools for achieving smooth, even finishes on a variety of materials.",
    image: "/images/Surface%20Conditioning%20Products/durakut_electrocoated_aloxide_cloth_rolls.png",
    featured: false,
    badge: "Surface Conditioning Cloth Rolls",
    applications: [
      "High-performance surface conditioning on a variety of materials",
      "Surface finishing for decorative applications",
      "Achieving smooth, even finishes on various substrates"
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
  return products.filter(
    (p) =>
      p.categorySlug === categorySlug ||
      p.categories?.some((category) => category.slug === categorySlug)
  );
}

export function getProductsByBrand(brand: string): Product[] {
  return products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
}
