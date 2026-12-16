"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall, Mail, Phone, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { mainNavItems } from "@/data/navigation";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeIndicator, setActiveIndicator] = useState<{ left: number; width: number } | null>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const nav = desktopNavRef.current;
    if (!nav) return;

    const updateIndicator = () => {
      const activeLink = nav.querySelector<HTMLAnchorElement>('[data-active="true"]');
      if (!activeLink) {
        setActiveIndicator(null);
        return;
      }

      const navBounds = nav.getBoundingClientRect();
      const linkBounds = activeLink.getBoundingClientRect();
      setActiveIndicator({
        left: linkBounds.left - navBounds.left - nav.clientLeft,
        width: linkBounds.width,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [pathname]);

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/90 backdrop-blur-xl shadow-[0_2px_16px_-4px_rgb(11_23_42/0.06)]">
      {/* Main Navigation Row */}
      <Container size="wide">
        <div className="flex h-17 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3 shrink-0">
            {/* Industrial Emblem */}
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-sm transition-transform group-hover:scale-105">
              <span className="text-sm font-black tracking-tighter">NM</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg sm:text-xl font-extrabold tracking-tight text-primary leading-none">
                NM Industries
              </span>
              <span className="mt-1 font-heading text-[10px] font-bold tracking-[0.2em] uppercase text-accent">
                Nexus Mechanism
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            ref={desktopNavRef}
            className="relative hidden items-center gap-1 rounded-full border border-border-light bg-surface-subtle/80 p-1 lg:flex"
            aria-label="Main Navigation"
          >
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-y-1 left-0 z-0 rounded-full bg-primary shadow-xs transition-[left,width] duration-300 ease-in-out motion-reduce:transition-none",
                !activeIndicator && "invisible"
              )}
              style={activeIndicator ?? undefined}
            />
            {mainNavItems.map((item) => {
              const active = isActiveRoute(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative z-10 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-200",
                    active
                      ? activeIndicator
                        ? "text-white"
                        : "bg-primary text-white shadow-xs"
                      : "text-text-secondary hover:bg-blue-100 hover:text-primary hover:shadow-2xs"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-2.5 lg:flex shrink-0">
            <Link href="/products">
              <Button variant="outline" size="sm" className="font-semibold">
                <span>Catalogue</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="accent" size="sm" className="font-bold">
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Request a Quote</span>
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-border-light bg-surface-subtle p-2.5 text-foreground transition-colors hover:bg-background-alt lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 text-foreground" />
            ) : (
              <Menu className="h-5 w-5 text-foreground" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-border-light bg-white/95 backdrop-blur-xl py-4 shadow-xl lg:hidden animate-slide-down">
          <Container>
            <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
              {mainNavItems.map((item) => {
                const active = isActiveRoute(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                      active
                        ? "bg-primary text-white"
                        : "text-foreground hover:bg-background-alt hover:text-primary"
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />}
                  </Link>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-border-light pt-4">
                <Link href="/products" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" size="md" className="w-full justify-center">
                    Catalogue
                  </Button>
                </Link>
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="accent" size="md" className="w-full justify-center">
                    <PhoneCall className="h-4 w-4" />
                    <span>Get Quote</span>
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
