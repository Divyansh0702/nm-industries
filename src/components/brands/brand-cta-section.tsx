"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import type { BrandInfo } from "@/types";

interface BrandCTASectionProps {
  brand: BrandInfo;
}

export function BrandCTASection({ brand }: BrandCTASectionProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="enquiry" className="relative overflow-hidden bg-primary py-16 sm:py-20 lg:py-24 text-white scroll-mt-18">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ backgroundColor: brand.accentColor }}
      />

      <Container size="wide" className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Heading & Information */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-md bg-accent/20 border border-accent/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-light">
              Brand Consultation
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Need Help Selecting the Right Product?
            </h2>

            <p className="mt-4 max-w-xl text-base text-slate-200 sm:text-lg leading-relaxed">
              Connect with our product specialists to choose the ideal {brand.name} specifications,
              grit sizes, and wheel dimensions for your industrial operations.
            </p>

            <div className="mt-8 space-y-3 max-w-md">
              <div className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 p-3.5 backdrop-blur-sm">
                <Mail className="h-5 w-5 text-accent-light shrink-0" />
                <span className="text-sm font-semibold text-white">
                  Email: info@nmindustries.com (Configurable)
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 p-3.5 backdrop-blur-sm">
                <Phone className="h-5 w-5 text-accent-light shrink-0" />
                <span className="text-sm font-semibold text-white">
                  B2B Wholesale & Supply Support (Configurable)
                </span>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <Link href="/brands" className="text-sm font-bold text-slate-300 hover:text-white transition-colors flex items-center gap-1.5">
                <span>View all brands</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Quick Enquiry Box */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white p-6 text-foreground shadow-2xl sm:p-8">
              <div className="border-b border-border-light pb-4">
                <h3 className="text-xl font-bold text-primary">
                  Enquire About {brand.name}
                </h3>
                <p className="mt-1 text-xs text-text-secondary">
                  Direct B2B product specification and quotation request.
                </p>
              </div>

              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-foreground">Enquiry Received</h4>
                  <p className="mt-2 text-sm text-text-secondary">
                    Thank you. Our team will review your {brand.name} requirements and respond shortly.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-6"
                    onClick={() => setSubmitted(false)}
                  >
                    Submit Another Enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                      Your Name / Company
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Workshop Manager / Apex Fab"
                      className="mt-1.5 w-full rounded-md border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                      Email or Phone Contact
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. name@company.com or phone"
                      className="mt-1.5 w-full rounded-md border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                      {brand.name} Product Range
                    </label>
                    <select
                      className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
                    >
                      {brand.categories.map((cat) => (
                        <option key={cat.id} value={cat.title}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                      Application or Size Requirements
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Specify sizes, metal workpiece types, or quantities needed..."
                      className="mt-1.5 w-full rounded-md border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
                    />
                  </div>

                  <div className="pt-2">
                    <Button type="submit" variant="accent" size="lg" className="w-full font-bold">
                      <span>Enquire About {brand.name}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
