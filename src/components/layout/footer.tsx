"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { footerNavGroups } from "@/data/navigation";

const subscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export function Footer() {
  const currentYear = useSyncExternalStore(subscribe, getClientYear, getServerYear);

  return (
    <footer className="relative overflow-hidden border-t-2 border-accent bg-primary-dark text-text-on-primary">
      {/* Subtle architectural pattern */}
      <div className="pointer-events-none absolute inset-0 industrial-grid-bg opacity-40" />

      {/* Main footer */}
      <div className="relative z-10 py-14 md:py-20">
        <Container size="wide">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand block (5 columns on large screens) */}
            <div className="lg:col-span-5">
              <Link href="/" className="group inline-flex items-center gap-3.5">
                {/* Industrial Emblem */}
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-sm transition-transform group-hover:scale-105">
              <span className="text-sm font-black tracking-tighter">NM</span>
            </div>
                <div className="flex flex-col">
                  <span className="font-heading text-xl font-extrabold tracking-tight text-white leading-none">
                    NM Industries
                  </span>
                  <span className="mt-1 font-heading text-[10px] font-bold tracking-[0.22em] uppercase text-accent-light">
                    Nexus Mechanism
                  </span>
                </div>
              </Link>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300">
                NM Industries specializes in heavy-duty cutting wheels, grinding discs,
                flap discs, and surface finishing abrasive solutions engineered for
                metal fabrication, manufacturing, and industrial trade applications.
              </p>

              {/* B2B Contact Cards */}
              <div className="mt-6 space-y-2.5 text-xs text-slate-300">
                <a
                  href="mailto:nmindustriessales@gmail.com,vinayak.nm.industries@gmail.com"
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-colors hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <Mail className="mt-0.5 h-4 w-4 text-accent-light shrink-0" />
                  <span className="leading-relaxed">
                    <strong className="block text-white font-semibold">Sales & Enquiries</strong>
                    nmindustriessales@gmail.com, vinayak.nm.industries@gmail.com
                  </span>
                </a>

                <a
                  href="tel:+919217513537"
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-colors hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <Phone className="mt-0.5 h-4 w-4 text-accent-light shrink-0" />
                  <span>
                    <strong className="block text-white font-semibold">B2B Sales Desk</strong>
                    +91 9217513537
                  </span>
                </a>

                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-accent-light shrink-0" />
                  <span className="leading-relaxed text-slate-300">
                    A 192 (Old 192), Maha Lakshmi Enclave, Kh-48/21 Gali No-4 A, Karawal Nagar, New Delhi, North East Delhi, Delhi, 110094
                  </span>
                </div>
              </div>
            </div>

            {/* Nav groups (7 columns split across 3 groups) */}
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
              {footerNavGroups.slice(0, 3).map((group) => (
                <div key={group.title}>
                  <h4 className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    {group.title}
                  </h4>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="group inline-flex items-center gap-1 text-sm text-slate-300 transition-colors hover:text-accent-light"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-70 group-hover:translate-x-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/20 py-5">
        <Container size="wide">
          <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
            <p>
              &copy; {currentYear} <span className="font-semibold text-slate-200">NM Industries</span>. All rights reserved. Precision Abrasive Solutions.
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
