import type { IndustryItem } from "@/types";

/**
 * Key industries that rely on abrasive and surface-finishing tools.
 * Uses verified local industrial photos depicting manufacturing, fabrication, welding, and metalwork.
 */
export const industriesServed: IndustryItem[] = [
  {
    id: "metal-fabrication",
    title: "Metal Fabrication",
    description:
      "Sheet metal preparation, weld seam leveling, structural cutting, and edge beveling across light and heavy fabricators.",
    image: "/images/industry-fabrication.jpg",
    applications: ["Weld Seam Grinding", "Plate Cutting", "Deburring & Beveling"],
    iconName: "Flame",
  },
  {
    id: "manufacturing",
    title: "Manufacturing & Machinery",
    description:
      "Tool maintenance, cast component cleanup, precision deburring, and surface preparation for assembly lines.",
    image: "/images/industry-manufacturing.jpg",
    applications: ["Part Finishing", "Machining Cleanup", "Surface Smoothing"],
    iconName: "Factory",
  },
  {
    id: "automotive",
    title: "Automotive & Transport",
    description:
      "Bodywork preparation, chassis weld leveling, rust removal, and precision finishing for automotive maintenance and repair.",
    image: "/images/industry-automotive.jpg",
    applications: ["Body Panel Prep", "Rust & Paint Removal", "Exhaust Fabrication"],
    iconName: "Car",
  },
  {
    id: "construction",
    title: "Construction & Infrastructure",
    description:
      "On-site cutting of rebar, structural I-beams, pipeline sections, and heavy steel reinforcement bars.",
    image: "/images/industry-construction.jpg",
    applications: ["Rebar & Pipe Cutting", "On-site Fitting", "Structural Steel"],
    iconName: "HardHat",
  },
  {
    id: "engineering",
    title: "Engineering & Tooling",
    description:
      "Precision grinding of dies, molds, shafts, and close-tolerance machined components with specialized abrasives.",
    image: "/images/industry-engineering.jpg",
    applications: ["Die & Mold Finishing", "Shaft Grinding", "Precision Contouring"],
    iconName: "Cog",
  },
  {
    id: "welding",
    title: "Welding & Pipework",
    description:
      "Pre-weld joint preparation, root-pass slag removal, post-weld dressing, and pipeline bevel finishing.",
    image: "/images/industry-welding.jpg",
    applications: ["Pre-Weld Beveling", "Root Pass Cleanup", "Cap Weld Dressing"],
    iconName: "Wrench",
  },
];
