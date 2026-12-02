"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, PhoneCall } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { mainNavItems } from "@/data/navigation";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-light bg-white/95 backdrop-blur-md shadow-xs">
      <Container size="wide">
        <div className="flex h-18 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Industrial Emblem */}
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-sm transition-transform group-hover:scale-105">
              <span className="text-sm font-black tracking-tighter">NM</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-primary leading-tight">
                NM Industries
              </span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-accent">
                Industrial Abrasives & Tools
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
            {mainNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-md px-3.5 py-2 text-sm font-semibold text-text-secondary transition-colors",
                  "hover:bg-background-alt hover:text-primary"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/contact">
              <Button variant="accent" size="sm" className="shadow-sm">
                <PhoneCall className="h-4 w-4" />
                <span>Request a Quote</span>
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2.5 text-foreground hover:bg-background-alt lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-border-light bg-white py-4 shadow-lg lg:hidden animate-slide-down">
          <Container>
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {mainNavItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-lg px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-background-alt hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              <div className="mt-4 border-t border-border-light pt-4">
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="accent" size="md" className="w-full justify-center">
                    <PhoneCall className="h-4 w-4" />
                    <span>Request a Quote</span>
                  </Button>
                </Link>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
