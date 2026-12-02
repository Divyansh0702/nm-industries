import type { NavItem } from "@/types";

/**
 * Main navigation items for NM Industries.
 * Updated to route Products directly to /products catalogue.
 */
export const mainNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Brands", href: "/brands" },
  { label: "Industries", href: "/#industries" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Footer navigation groups with structured links.
 */
export const footerNavGroups = [
  {
    title: "Product Categories",
    items: [
      { label: "Cutting Wheels", href: "/products/category/cutting-wheels" },
      { label: "Grinding Wheels", href: "/products/category/grinding-wheels" },
      { label: "Flap Discs", href: "/products/category/flap-discs" },
      { label: "Surface Conditioning", href: "/products/category/surface-conditioning" },
      { label: "Polishing Products", href: "/products/category/polishing-products" },
      { label: "Non-Woven Abrasives", href: "/products/category/non-woven-abrasives" },
      { label: "Sanding Discs", href: "/products/category/sanding-discs" },
      { label: "Specialised Abrasives", href: "/products/category/specialised-abrasives" },
    ],
  },
  {
    title: "Brands",
    items: [
      { label: "Brands Overview", href: "/brands" },
      { label: "Dura-Kut (Cutting)", href: "/brands/dura-kut" },
      { label: "Dura-Shine (Finishing)", href: "/brands/dura-shine" },
      { label: "PreAb (Grinding)", href: "/brands/preab" },
    ],
  },
  {
    title: "Industries",
    items: [
      { label: "Metal Fabrication", href: "/#industries" },
      { label: "Manufacturing", href: "/#industries" },
      { label: "Automotive", href: "/#industries" },
      { label: "Construction", href: "/#industries" },
      { label: "Engineering", href: "/#industries" },
      { label: "Welding & Fabrication", href: "/#industries" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Why Choose Us", href: "/#why-choose" },
      { label: "Contact & Enquiry", href: "/contact" },
    ],
  },
];
