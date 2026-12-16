"use client";

import { useState } from "react";
import { Mail, Phone, MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { submitEnquiry } from "@/lib/submit-enquiry";

export function CTASection() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedProductType, setSelectedProductType] = useState("Cutting Wheels");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formOpenedAt] = useState(() => Date.now());

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError("");
    const formData = new FormData(e.currentTarget);

    try {
      await submitEnquiry({
        customerName: String(formData.get("customerName") || ""),
        customerEmail: String(formData.get("customerEmail") || ""),
        phoneNumber: String(formData.get("phoneNumber") || ""),
        productName: selectedProductType,
        subject: `New Product Enquiry - ${selectedProductType}`,
        message: String(formData.get("message") || ""),
        category: selectedProductType,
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
    <section id="contact" className="relative overflow-hidden bg-primary py-16 sm:py-22 lg:py-26 text-white scroll-mt-16">
      {/* Architectural Pattern & Spotlight */}
      <div className="pointer-events-none absolute inset-0 industrial-dots-bg opacity-60" />
      <div className="pointer-events-none absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 h-[32rem] w-[32rem] rounded-full bg-accent/15 blur-3xl" />

      <Container size="wide" className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Heading & Contact Channels */}
          <div className="lg:col-span-6 xl:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/40 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-light">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
              Direct Product Enquiry
            </span>

            <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.12]">
              Looking for the Right Abrasive Solution?
            </h2>

            <p className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg leading-relaxed">
              Connect with our team to find the right product for your application.
              Whether you need bulk cutting wheels, specialized flap discs, or technical
              material recommendations, our team is ready to assist.
            </p>

            {/* Contact Channels */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 max-w-2xl">
              <a
                href="tel:+919217513537"
                className="group flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md transition-all hover:border-red-500/40 hover:bg-white/[0.1]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-sm transition-transform group-hover:scale-105">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                    Phone Enquiry
                  </span>
                  <p className="mt-0.5 text-sm font-bold text-red-400">
                    Call Us
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/919217513537"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md transition-all hover:border-emerald-400/40 hover:bg-white/[0.1]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 transition-transform group-hover:scale-105">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                    WhatsApp Support
                  </span>
                  <p className="mt-0.5 text-sm font-bold text-emerald-300">
                    Chat on WhatsApp
                  </p>
                </div>
              </a>

              <a
                href="mailto:vinayak.nm.industries@gmail.com,nmindustriessales@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md transition-all hover:border-blue-500/40 hover:bg-white/[0.1] sm:col-span-2"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 border border-white/20 text-blue-400 transition-transform group-hover:scale-105">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                    Email Inquiries
                  </span>
                  <p className="mt-0.5 truncate text-sm font-bold text-blue-400">
                    Send us an Email
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Elevated Quick Enquiry Form Card */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white p-6 text-foreground shadow-2xl sm:p-8">
              <div className="border-b border-border-light pb-4">
                <h3 className="font-heading text-xl font-extrabold text-primary">
                  Request an Enquiry
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-text-secondary">
                  Fill in your details and product requirement.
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
                    Thank you for reaching out to NM Industries. Our team will review your requirement and respond promptly.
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
                      Product Category of Interest
                    </label>
                    <select
                      value={selectedProductType}
                      onChange={(e) => setSelectedProductType(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden cursor-pointer"
                    >
                      <option value="Cutting Wheels">Cutting Wheels (Dura-Kut)</option>
                      <option value="Grinding Wheels">Grinding Wheels (PreAb)</option>
                      <option value="Flap Discs">Flap Discs (Dura-Shine)</option>
                      <option value="Polishing Products">Polishing &amp; Conditioning Products</option>
                      <option value="Non-Woven Abrasives">Non-Woven Abrasives</option>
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

                  <div className="pt-2 flex flex-col gap-2">
                    {error && (
                      <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                        {error}
                      </p>
                    )}
                    <Button type="submit" disabled={submitting} variant="accent" size="lg" className="w-full font-bold">
                      <span>{submitting ? "Sending..." : "Request an Enquiry"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <p className="text-center text-xs text-text-muted">
                      Direct B2B enquiry — No automated marketing.
                    </p>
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
