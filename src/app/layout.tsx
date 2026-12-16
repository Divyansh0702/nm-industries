import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

/* ============================================
   Root Metadata
   ============================================ */
export const metadata: Metadata = {
  title: {
    default: "NM Industries Nexus Mechanism — Industrial Abrasives & Tools",
    template: "%s | NM Industries",
  },
  description:
    "NM Industries Nexus Mechanism — Abrasives & Power Tools deals in a wide range of abrasive products, including cutting wheels, grinding wheels, and power tool accessories for industrial, commercial, and workshop applications. We cater to retailers, dealers, fabricators, contractors, and industrial customers with a focus on quality products, competitive pricing, and reliable service. Our products are suitable for metalworking, fabrication, construction, and general industrial requirements. We believe in building long-term business relationships through consistent quality, customer satisfaction, and a commitment to understanding our customers’ needs. For cutting wheels, grinding wheels, and other abrasive products.",
};

/* ============================================
   Root Layout
   ============================================ */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground font-sans selection:bg-primary selection:text-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
