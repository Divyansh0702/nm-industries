import type { BrandInfo } from "@/types";

/**
 * Comprehensive Brand Families Data for NM Industries:
 * 1. Dura-Kut: Cutting wheels & cut-off solutions
 * 2. Dura-Shine: Surface conditioning, flap discs, and polishing
 * 3. PreAb: Heavy-duty grinding wheels & stock removal
 */
export const brandFamilies: BrandInfo[] = [
  {
    id: "dura-kut",
    slug: "dura-kut",
    name: "Dura-Kut",
    tagline: "Precision & Speed in Metal Cutting",
    positioning: "Precision Cutting & High-Speed Material Severing",
    description:
      "Engineered specifically for clean, rapid cuts across steel, stainless steel (INOX), and structural profiles with minimal burr and controlled heat generation.",
    overview: [
      "Dura-Kut is NM Industries' dedicated brand for precision metal-cutting applications. Designed to meet the speed and straightness demands of heavy fabrication shops, pipe yards, and structural steel erectors.",
      "Every wheel incorporates high-tensile fiberglass mesh reinforcement and premium aluminum oxide or zirconia grain formulations, resulting in clean cuts with minimal material loss and maximum wheel longevity.",
      "The line is optimized to minimize thermal discoloration on sensitive stainless alloys and prevent wheel pinching during deep cross-section cuts."
    ],
    specialty: [
      "Thin Cut-Off Wheels",
      "INOX Cutting Wheels",
      "Stationary Chopsaw Discs",
    ],
    heroImage: "/images/Cutting%20Wheels/durakut_plus_super_thin_cutting_wheels_type41.png",
    accentColor: "#d91e36",
    categories: [
      {
        id: "thin-cutoff",
        title: "Thin Cut-Off Wheels",
        description:
          "Ultra-thin wheels for rapid, burr-free cuts on sheet metal, thin-wall pipes, and structural tubing with minimal tool resistance.",
        image: "/images/Cutting%20Wheels/durakut_super_thin_cutting_wheels_type41.png",
        badge: "Ultra-Thin Fast Cut",
      },
      {
        id: "inox-cutting",
        title: "INOX Cutting Wheels",
        description:
          "Formulated for clean stainless steel cutting to help prevent rust contamination and thermal discoloration on sensitive alloys.",
        image: "/images/Cutting%20Wheels/durakut_plus_super_thin_cutting_wheels_type41.png",
        badge: "Contaminant-Free INOX",
      },
      {
        id: "chopsaw-discs",
        title: "Stationary Chopsaw Discs",
        description:
          "Heavy-duty reinforced wheels engineered for chop saws and depressed-center cutting on structural I-beams, angle iron, and bar stock.",
        image: "/images/Cutting%20Wheels/durakut_plus_depressed_centre_wheel_type27.png",
        badge: "Stationary Heavy Cut",
      },
    ],
    applications: [
      "Structural steel beam cutting & fabrication",
      "Stainless steel pipe & vessel sectioning",
      "Rebar and reinforcing rod sizing on construction sites",
      "Sheet metal ducting, enclosure, and light gauge slitting",
      "Pre-weld joint cut-offs and clean edge squaring",
      "Exhaust tubing and automotive chassis cutting",
    ],
  },
  {
    id: "dura-shine",
    slug: "dura-shine",
    name: "Dura-Shine",
    tagline: "Superior Surface Conditioning & Finishing",
    positioning: "Surface Conditioning, Weld Blending & Fine Finishing",
    description:
      "A comprehensive abrasive family for weld blending, deburring, scratch pattern refinement, and high-luster surface finishing across metals.",
    overview: [
      "Dura-Shine bridges the essential stages between coarse weld removal and final surface refinement. Engineered for uniform stock removal without gouging or overheating the workpiece.",
      "The product family includes angled and flat flap discs in zirconia and ceramic grains, alongside non-woven surface conditioning discs, deburring pads, and precision unitized wheels.",
      "Whether achieving an architectural satin grain on stainless steel or prepping automotive panels for coating, Dura-Shine provides consistent scratch patterns and operator comfort."
    ],
    specialty: [
      "Flap Discs (Type 27 & Type 29)",
      "Zirconia & Ceramic Grain Discs",
      "Surface Conditioning Discs",
      "Polishing & Finishing Wheels",
    ],
    heroImage: "/images/Polishing%20Products/durashine_non_woven_polishing_wheels.png",
    accentColor: "#0b172a",
    categories: [
      {
        id: "flap-discs",
        title: "Flap Discs (Type 27 & 29)",
        description:
          "Angled and flat flap disc configurations delivering aggressive stock removal, weld blending, and edge beveling in a single pass.",
        image: "/images/Flap%20Discs/durakut_gold_plastic_backing_flap_disc.png",
        badge: "Weld Blending",
      },
      {
        id: "zirconia-abrasives",
        title: "Zirconia Abrasive Products",
        description:
          "High-pressure zirconia alumina grain discs that micro-fracture during use, ensuring continuously sharp cutting edges on carbon steel and alloys.",
        image: "/images/Flap%20Discs/durakut_plus_flap_disc.png",
        badge: "High-Pressure Cut",
      },
      {
        id: "ceramic-abrasives",
        title: "Ceramic Abrasive Products",
        description:
          "Premium self-sharpening ceramic grain for cooler grinding temperatures and exceptional removal rates on tough alloys and stainless steels.",
        image: "/images/Flap%20Discs/durakut_cermaic_coated_velcro_flim_disc.png",
        badge: "Cool Grinding Action",
      },
      {
        id: "surface-conditioning",
        title: "Surface Conditioning Products",
        description:
          "Abrasive sheets, waterproof papers, and open-web discs for cleaning oxidation, blending scratch transitions, and producing uniform directional finishes.",
        image: "/images/Surface%20Conditioning%20Products/DK-310_waterproof_paper.png",
        badge: "Uniform Finish",
      },
      {
        id: "polishing-finishing",
        title: "Polishing & Finishing Products",
        description:
          "High-density unitized wheels, non-woven pads, and fine polishing materials for mirror-finish metalwork and sanitary equipment.",
        image: "/images/Polishing%20Products/durashine_non_woven_polishing_wheels.png",
        badge: "Mirror Polish",
      },
    ],
    applications: [
      "Fillet weld blending, corner leveling & seam smoothing",
      "Stainless steel food and pharmaceutical equipment finishing",
      "Architectural handrail, tank, and sanitary vessel polishing",
      "Automotive body panel scratch blending and paint preparation",
      "Laser and plasma cut edge deburring and radius beveling",
      "Rust, scale, and surface oxidation removal without parent metal loss",
    ],
  },
  {
    id: "preab",
    slug: "preab",
    name: "PreAb",
    tagline: "Heavy-Duty Grinding & Stock Removal",
    positioning: "Heavy-Duty Grinding, Snagging & Stock Removal",
    description:
      "Resilient bonded abrasives engineered for aggressive weld removal, heavy foundry snagging, beveling, and demanding metal dressing.",
    overview: [
      "PreAb is built for the most arduous material-removal demands in heavy manufacturing, foundries, shipyards, and structural fabrication.",
      "Combining high-strength fiberglass reinforcing layers with tough, impact-resistant abrasive grains, PreAb grinding wheels withstand high contact pressures while dampening operator vibration.",
      "The formulation promotes controlled grain shedding, preventing wheel glazing and sustaining maximum removal rate from the first pass to wheel discard."
    ],
    specialty: [
      "Depressed-Center Grinding Wheels",
      "Bonded Abrasive Grinding Products",
      "Specialised Heavy Grinding Tools",
    ],
    heroImage: "/images/Grinding%20Wheels/preab_disc_grinding_wheels.png",
    accentColor: "#162b4d",
    categories: [
      {
        id: "depressed-center",
        title: "Depressed-Center Grinding Wheels",
        description:
          "Heavy-gauge wheels built for aggressive weld bead leveling, root-pass slag dressing, and heavy plate beveling.",
        image: "/images/Grinding%20Wheels/preab_resin_bonded_grinding_wheels.png",
        badge: "High Stock Removal",
      },
      {
        id: "bonded-abrasives",
        title: "Bonded Abrasive Grinding Products",
        description:
          "Multi-layered resinoid-bonded abrasive discs providing balanced wheel rotation, thermal resistance, and durability under high working loads.",
        image: "/images/Grinding%20Wheels/preab_disc_grinding_wheels.png",
        badge: "Reinforced Bond",
      },
      {
        id: "specialised-grinding",
        title: "Specialised Grinding Products",
        description:
          "Precision tool-room wheels, cylindrical grinders, and heavy snagging wheels for foundry dressing and close-tolerance machining.",
        image: "/images/Grinding%20Wheels/preab_tool_room_grinding_wheels.png",
        badge: "Foundry & Tooling",
      },
    ],
    applications: [
      "Heavy weld seam removal and structural fabrication dressing",
      "Pipe beveling, root-pass grinding, and weld cap leveling",
      "Foundry casting cleanup, riser cut-off, and heavy gate snagging",
      "Shipyard steel plate leveling, flame-cut edge dressing",
      "Machinery frame weld preparation and bevel chamfering",
      "High-pressure carbon steel snagging and scale removal",
    ],
  },
];

/**
 * Helper to look up a brand by slug
 */
export function getBrandBySlug(slug: string): BrandInfo | undefined {
  return brandFamilies.find((brand) => brand.slug === slug);
}
