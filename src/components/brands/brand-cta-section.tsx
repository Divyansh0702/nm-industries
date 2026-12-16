"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { submitEnquiry } from "@/lib/submit-enquiry";
import type { BrandInfo } from "@/types";

interface BrandCTASectionProps {
  brand: BrandInfo;
}

export function BrandCTASection({ brand }: BrandCTASectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formOpenedAt] = useState(() => Date.now());

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const category = String(formData.get("category") || brand.name);

    try {
      await submitEnquiry({
        customerName: String(formData.get("customerName") || ""),
        customerEmail: String(formData.get("customerEmail") || ""),
        phoneNumber: String(formData.get("phoneNumber") || ""),
        productName: `${brand.name} - ${category}`,
        subject: `New Product Enquiry - ${brand.name}`,
        message: String(formData.get("message") || ""),
        category,
        website: String(formData.get("website") || ""),
        submittedAt: formOpenedAt,
        submissionId: crypto.randomUUID(),
      });
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to send your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enquiry" className="relative overflow-hidden bg-primary py-16 sm:py-22 lg:py-24 text-white scroll-mt-18">
      <div className="pointer-events-none absolute inset-0 industrial-dots-bg opacity-60" />
      <div
        className="pointer-events-none absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: brand.accentColor }}
      />

      <Container size="wide" className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 xl:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/40 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-light">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
              Brand Consultation
            </span>

            <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Need Help Selecting the Right Product?
            </h2>

            <p className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg leading-relaxed">
              Connect with our product specialists to choose the ideal {brand.name} specifications,
              grit sizes, and wheel dimensions for your industrial operations.
            </p>

            <div className="mt-8 space-y-3 max-w-md">
              <a
                href="mailto:nmindustriessales@gmail.com"
                className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md transition-colors hover:bg-white/[0.1]"
              >
                <Mail className="h-5 w-5 text-accent-light shrink-0" />
                <span className="text-sm font-semibold text-white">
                  nmindustriessales@gmail.com
                </span>
              </a>
              <a
                href="tel:+919217513537"
                className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md transition-colors hover:bg-white/[0.1]"
              >
                <Phone className="h-5 w-5 text-accent-light shrink-0" />
                <span className="text-sm font-semibold text-white">
                  B2B Sales Desk: +91 9217513537
                </span>
              </a>
            </div>

            <div className="mt-8 flex gap-4">
              <Link
                href="/brands"
                className="text-sm font-bold text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <span>View all brands</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 xl:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white p-6 text-foreground shadow-2xl sm:p-8">
              <div className="border-b border-border-light pb-4">
                <h3 className="font-heading text-xl font-extrabold text-primary">
                  Enquire About {brand.name}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-text-secondary">
                  Direct B2B product specification and quotation request.
                </p>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 font-heading text-lg font-bold text-foreground">
                    Enquiry Received
                  </h4>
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
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <div>
                    <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                      Your Name / Company *
                    </label>
                    <input
                      type="text"
                      name="customerName"
                      required
                      placeholder="e.g. Workshop Manager / Apex Fab"
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="customerEmail"
                        required
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phoneNumber"
                        required
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                      {brand.name} Product Range
                    </label>
                    <select
                      name="category"
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden cursor-pointer"
                    >
                      {brand.categories.map((cat) => (
                        <option key={cat.id} value={cat.title}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                      Application or Size Requirements *
                    </label>
                    <textarea
                      rows={3}
                      name="message"
                      required
                      placeholder="Specify sizes, metal workpiece types, or quantities needed..."
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden"
                    />
                  </div>

                  <div className="pt-2">
                    {error && (
                      <p role="alert" className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                        {error}
                      </p>
                    )}
                    <Button type="submit" disabled={submitting} variant="accent" size="lg" className="w-full font-bold">
                      <span>{submitting ? "Sending..." : `Enquire About ${brand.name}`}</span>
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
