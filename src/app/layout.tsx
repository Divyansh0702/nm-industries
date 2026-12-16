import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

/* ============================================
   Root Metadata
   ============================================
   Foundation metadata structure.
   SEO-specific metadata will be added in later phases.
   ============================================ */
export const metadata: Metadata = {
  title: {
    default: "NM Industries Nexus Mechanism — Industrial Abrasives & Tools",
    template: "%s | NM Industries",
  },
  description:
    "NM Industries is a leading manufacturer of premium industrial abrasives, cutting discs, grinding wheels, and professional tools.",
};

/* ============================================
   Root Layout
   ============================================ */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
