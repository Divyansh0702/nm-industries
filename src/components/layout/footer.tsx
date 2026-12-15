"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { footerNavGroups } from "@/data/navigation";

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-primary-light bg-primary text-text-on-primary">
      {/* Main footer */}
      <div className="py-14 md:py-18">
        <Container size="wide">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
            {/* Brand block (2 columns on large screens) */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-white shadow-sm">
                  <span className="text-sm font-black tracking-tighter">NM</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-extrabold tracking-tight text-white leading-tight">
                    NM Industries
                  </span>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-accent-light">
                    Nexus Mechansim
                  </span>
                </div>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                NM Industries specializes in heavy-duty cutting wheels, grinding discs,
                flap discs, and surface finishing abrasive solutions engineered for
                metal fabrication, manufacturing, and industrial trade applications.
              </p>

              {/* B2B Contact Placeholders — Clearly Identified */}
              <div className="mt-6 space-y-2.5 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-accent-light shrink-0" />
                  <span>Email: nmindustriessales@gmail.com, vinayak.nm.industries.@gmail.com</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-accent-light shrink-0" />
                  <span>B2B Sales Desk: +91 9217513537</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-accent-light shrink-0" />
                  <span>Location: A 192 (Old 192), Maha Lakshmi Enclave, Kh-48/21 Gali No-4 A, Karawal Nagar, New Delhi, North East Delhi, Delhi, 110094</span>
                </div>
              </div>
            </div>

            {/* Nav groups (3 columns) */}
            {footerNavGroups.slice(0, 3).map((group) => (
              <div key={group.title}>
                <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
                  {group.title}
                </h4>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-xs text-slate-300 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6">
        <Container size="wide">
          <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
            <p>&copy; {currentYear} NM Industries. All rights reserved. Precision Abrasive Solutions.</p>
            <div className="flex gap-6">
              <Link href="#categories" className="hover:text-white transition-colors">
                Products
              </Link>
              <Link href="#brands" className="hover:text-white transition-colors">
                Brands
              </Link>
              <Link href="#contact" className="hover:text-white transition-colors">
                Direct Enquiry
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
