"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MessageSquare, MapPin, ArrowRight, CheckCircle2, Tag } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { submitEnquiry } from "@/lib/submit-enquiry";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product") || "";
  const brandParam = searchParams.get("brand") || "";
  const categoryParam = searchParams.get("category") || "";

  const initialMessage = productParam
    ? `I would like to enquire about availability, technical specifications, and quotation for ${productParam}.`
    : brandParam
      ? `I am interested in products from the ${brandParam} range${categoryParam ? ` (${categoryParam})` : ""}.`
      : categoryParam
        ? `I would like to enquire about products in the ${categoryParam} category.`
        : "";

  const [productName, setProductName] = useState(productParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "Cutting Wheels");
  const [message, setMessage] = useState(initialMessage);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formOpenedAt] = useState(() => Date.now());

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError("");
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      await submitEnquiry({
        customerName: String(formData.get("customerName") || ""),
        customerEmail: String(formData.get("customerEmail") || ""),
        phoneNumber: String(formData.get("phoneNumber") || ""),
        productName: productName || String(formData.get("productName") || ""),
        subject: `New Product Enquiry - ${selectedCategory}`,
        message: String(formData.get("message") || ""),
        companyName: String(formData.get("companyName") || ""),
        category: selectedCategory,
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
    <div className="flex-1 rounded-3xl border border-border/90 bg-white p-6 sm:p-10 text-foreground shadow-[var(--shadow-lg)]">
      <div className="border-b border-border-light pb-5">
        <h2 className="font-heading text-2xl font-extrabold text-primary">
          Product Enquiry &amp; Quotation Request
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-text-secondary">
          Fill in your details below. For specific product requirements, our technical abrasive team will contact you.
        </p>

        {/* Selected Product Banner */}
        {productName && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-accent/8 border border-accent/20 p-3.5 text-xs">
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4 text-accent shrink-0" />
              <span className="font-semibold text-text-secondary">
                Selected Product: <strong className="text-foreground">{productName}</strong>
              </span>
            </div>
            <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
              Enquiry Attached
            </span>
          </div>
        )}
      </div>

      {submitted ? (
        <div className="py-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h3 className="mt-5 font-heading text-xl font-extrabold text-foreground">
            Enquiry Received Successfully
          </h3>
          <p className="mt-2 text-sm text-text-secondary max-w-md mx-auto">
            Thank you for reaching out to NM Industries. Our technical sales team has received your enquiry regarding{" "}
            {productName ? <strong>{productName}</strong> : "our industrial abrasive products"} and will contact you promptly.
          </p>
          <div className="mt-6">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => {
                setSubmitted(false);
                setProductName("");
                setMessage("");
              }}
              className="font-bold"
            >
              Submit Another Enquiry
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                Your Name / Contact Person *
              </label>
              <input
                type="text"
                name="customerName"
                required
                placeholder="e.g. John Doe / Workshop Manager"
                className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                Company Name / Organization
              </label>
              <input
                type="text"
                name="companyName"
                placeholder="e.g. Apex Metal Fabricators Ltd"
                className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden"
              />
            </div>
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
                Phone Number / Mobile *
              </label>
              <input
                type="tel"
                name="phoneNumber"
                required
                placeholder="e.g. +91 98765 43210"
                className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
              Product Category of Interest
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden cursor-pointer"
            >
              <option value="Cutting Wheels">Cutting Wheels (Dura-Kut)</option>
              <option value="Grinding Wheels">Grinding Wheels (PreAb)</option>
              <option value="Flap Discs">Flap Discs (Dura-Shine)</option>
              <option value="Surface Conditioning">Surface Conditioning Products</option>
              <option value="Polishing Products">Polishing Products</option>
              <option value="Non-Woven Abrasives">Non-Woven Abrasives</option>
            </select>
          </div>

          {productName && (
            <div>
              <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                Specific Product Requested
              </label>
              <input
                type="text"
                name="productName"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-surface-subtle px-3.5 py-2.5 text-sm font-semibold text-foreground transition-colors focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden"
              />
            </div>
          )}

          <div>
            <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
              Enquiry Details / Requirements *
            </label>
            <textarea
              rows={4}
              name="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Specify workpiece metals, required dimensions, grit sizes, estimated quantities, or application challenges..."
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
              <span>{submitting ? "Sending..." : "Submit B2B Enquiry"}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <p className="mt-3 text-center text-xs text-text-muted">
              Direct B2B communication. No automated spam or third-party marketing.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="flex flex-col bg-background">
      {/* Contact Page Hero */}
      <section className="relative overflow-hidden bg-primary py-16 sm:py-20 lg:py-24 text-white">
        <div className="pointer-events-none absolute inset-0 industrial-grid-bg" />
        <div className="pointer-events-none absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

        <Container size="wide" className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/40 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-light">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
              Direct B2B Inquiries
            </span>

            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight">
              Contact &amp; Product Enquiry
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Connect with our technical abrasive specialists for product selection, specifications,
              wholesale supply, or test samples.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content: Info & Form */}
      <section className="py-16 sm:py-20 bg-background-alt">
        <Container size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Direct Contact Info Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-accent">
                  Support Channels
                </span>
                <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-foreground">
                  Get in Touch with Our Team
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  Whether you need bulk cutting wheels for structural fabrication, specialized flap discs
                  for finishing, or technical advice for difficult metals, our team is ready to assist.
                </p>
              </div>

              {/* Channels Grid */}
              <div className="space-y-4 pt-2">
                <div className="flex flex-col gap-4 rounded-2xl border border-border/90 bg-white p-5 shadow-[var(--shadow-sm)] transition-all hover:shadow-[var(--shadow-md)]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-text-muted">
                        Phone Enquiry
                      </h3>
                      <p className="mt-1 text-xs text-text-secondary">
                        Direct Technical Support
                      </p>
                    </div>
                  </div>
                  <a
                    href="tel:+919217513537"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-bold text-white! shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-md"
                  >
                    <Phone className="h-4 w-4" />
                    Call Us
                  </a>
                </div>

                <div className="flex flex-col gap-4 rounded-2xl border border-border/90 bg-white p-5 shadow-[var(--shadow-sm)] transition-all hover:shadow-[var(--shadow-md)]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-text-muted">
                        WhatsApp Enquiry
                      </h3>
                      <p className="mt-1 text-xs text-text-secondary">
                        Instant Product &amp; Quotation Support
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/919217513537"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-bold text-white! shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Chat with Us
                  </a>
                </div>

                <div className="flex flex-col gap-4 rounded-2xl border border-border/90 bg-white p-5 shadow-[var(--shadow-sm)] transition-all hover:shadow-[var(--shadow-md)]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-text-muted">
                        Email Inquiries
                      </h3>
                      <p className="mt-1 text-xs text-text-secondary truncate">
                        For Product Selection, Quotations, and Technical Support
                      </p>
                    </div>
                  </div>
                  <a
                    href="mailto:vinayak.nm.industries@gmail.com,nmindustriessales@gmail.com"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white! shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-light hover:shadow-md"
                  >
                    <Mail className="h-4 w-4" />
                    Mail Us
                  </a>
                </div>

                <div className="flex flex-col gap-4 rounded-2xl border border-border/90 bg-white p-5 shadow-[var(--shadow-sm)] transition-all hover:shadow-[var(--shadow-md)]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-primary ring-1 ring-border">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-text-muted">
                        Industrial Supply Office
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                        A 192 (Old 192), Maha Lakshmi Enclave, Kh-48/21 Gali No-4 A, Karawal Nagar, New Delhi, Delhi 110094
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=A%20192%20(Old%20192)%2C%20Maha%20Lakshmi%20Enclave%2C%20Kh-48%2F21%20Gali%20No-4%20A%2C%20Karawal%20Nagar%2C%20New%20Delhi%2C%20North%20East%20Delhi%2C%20Delhi%2C%20110094"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-subtle px-4 text-sm font-bold text-primary shadow-2xs transition-all hover:border-primary/40 hover:bg-white"
                  >
                    <MapPin className="h-4 w-4 text-accent" />
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Form Wrapped in Suspense */}
            <div className="lg:col-span-7 lg:flex">
              <Suspense
                fallback={
                  <div className="w-full rounded-3xl border border-border bg-white p-12 text-center text-sm font-semibold text-text-muted">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactFormInner />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
