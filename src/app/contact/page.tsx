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
      ? `I am interested in products from the ${brandParam} range.`
      : categoryParam
        ? `I would like to enquire about products in the ${categoryParam} category.`
        : "";

  const [productName, setProductName] = useState(productParam);
  const [selectedCategory, setSelectedCategory] = useState("Cutting Wheels");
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
    <div className="flex-1 rounded-2xl border border-white/20 bg-white p-6 sm:p-10 text-foreground shadow-2xl">
      <div className="border-b border-border-light pb-5">
        <h2 className="text-2xl font-extrabold text-primary">
          Product Enquiry & Quotation Request
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-text-secondary">
          Fill in your details below. For specific product requirements, our technical abrasive team will contact you.
        </p>

        {/* Selected Product Banner */}
        {productName && (
          <div className="mt-4 flex items-center justify-between rounded-lg bg-accent/10 border border-accent/20 p-3.5 text-xs">
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4 text-accent shrink-0" />
              <span className="font-semibold text-text-secondary">
                Selected Product: <strong className="text-foreground">{productName}</strong>
              </span>
            </div>
            <span className="rounded bg-accent px-2 py-0.5 text-[11px] font-bold text-white shadow-xs">
              Enquiry Attached
            </span>
          </div>
        )}
      </div>

      {submitted ? (
        <div className="py-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h3 className="mt-5 text-xl font-extrabold text-foreground">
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
              <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                Your Name / Contact Person *
              </label>
              <input
                type="text"
                name="customerName"
                required
                placeholder="e.g. John Doe / Workshop Manager"
                className="mt-1.5 w-full rounded-md border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                Company Name / Organization
              </label>
              <input
                type="text"
                name="companyName"
                placeholder="e.g. Apex Metal Fabricators Ltd"
                className="mt-1.5 w-full rounded-md border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                Email Address *
              </label>
              <input
                type="email"
                name="customerEmail"
                required
                placeholder="name@company.com"
                className="mt-1.5 w-full rounded-md border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                Phone Number / Mobile *
              </label>
              <input
                type="tel"
                name="phoneNumber"
                required
                placeholder="e.g. +91 98765 43210"
                className="mt-1.5 w-full rounded-md border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
              Product Category of Interest
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden cursor-pointer"
            >
              <option value="Cutting Wheels">Cutting Wheels (Dura-Kut)</option>
              <option value="Grinding Wheels">Grinding Wheels (PreAb)</option>
              <option value="Flap Discs">Flap Discs (Dura-Shine)</option>
              <option value="Surface Conditioning">Surface Conditioning Products</option>
              <option value="Polishing Products">Polishing Products</option>
              <option value="Non-Woven Abrasives">Non-Woven Abrasives</option>
              <option value="Sanding Discs">Sanding Discs</option>
              <option value="Specialised Abrasives">Specialised Industrial Abrasives</option>
            </select>
          </div>

          {productName && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                Specific Product Requested
              </label>
              <input
                type="text"
                name="productName"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
              Enquiry Details / Requirements *
            </label>
            <textarea
              rows={4}
              name="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Specify workpiece metals, required dimensions, grit sizes, estimated quantities, or application challenges..."
              className="mt-1.5 w-full rounded-md border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
            />
          </div>

          <div className="pt-2">
            {error && (
              <p role="alert" className="mb-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}
            <Button type="submit" disabled={submitting} variant="accent" size="lg" className="w-full font-bold shadow-md">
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
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

        <Container size="wide" className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block rounded-md bg-accent/20 border border-accent/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-light mb-4">
              Direct B2B Inquiries
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight">
              Contact & Product Enquiry
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Connect with our technical abrasive specialists for product selection, specifications,
              wholesale supply, or test samples.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content: Info & Form */}
      <section className="py-16 sm:py-20 bg-background-alt">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Direct Contact Info Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent">
                  Support Channels
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-foreground">
                  Get in Touch with Our Team
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  Whether you need bulk cutting wheels for structural fabrication, specialized flap discs
                  for finishing, or technical advice for difficult metals, our team is ready to assist.
                </p>
              </div>

              {/* Channels Grid */}
              <div className="space-y-4 pt-2">
                <div className="flex flex-col gap-4 rounded-xl border border-border bg-white p-5 shadow-xs">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-white shadow-xs">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                        Phone Enquiry
                      </h3>
                      <p className="mt-1 text-xs text-text-secondary">
                        Always Available for Technical Support
                      </p>
                    </div>
                  </div>
                  <a
                    href="tel:+919217513537"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-white! shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Phone className="h-4 w-4" />
                    Call Us
                  </a>
                </div>

                <div className="flex flex-col gap-4 rounded-xl border border-border bg-white p-5 shadow-xs">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-xs">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                        WhatsApp Enquiry
                      </h3>
                      <p className="mt-1 text-xs text-text-secondary">
                        Instant Product Support
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/919217513537"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white! shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Chat with Us
                  </a>
                </div>

                <div className="flex flex-col gap-4 rounded-xl border border-border bg-white p-5 shadow-xs">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-xs">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                        Email Inquiries
                      </h3>
                      <p className="mt-1 text-xs text-text-secondary">
                        Direct response within 24 business hours
                      </p>
                    </div>
                  </div>
                  <a
                    href="mailto:vinayak.nm.industries@gmail.com,nmindustriessales@gmail.com"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white! shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-light hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Mail className="h-4 w-4" />
                    Mail Us
                  </a>
                </div>

                <div className="flex flex-col gap-4 rounded-xl border border-border bg-white p-5 shadow-xs">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-400 text-primary">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                        Industrial Supply
                      </h3>
                      <p className="mt-1 text-xs text-text-secondary">
                        Come visit us!
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=A%20192%20(Old%20192)%2C%20Maha%20Lakshmi%20Enclave%2C%20Kh-48%2F21%20Gali%20No-4%20A%2C%20Karawal%20Nagar%2C%20New%20Delhi%2C%20North%20East%20Delhi%2C%20Delhi%2C%20110094"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-blue-400 px-4 py-2 text-sm font-bold text-primary text-white! shadow-xs transition-colors hover:bg-background-alt"
                  >
                    <MapPin className="h-4 w-4" />
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Form Wrapped in Suspense */}
            <div className="lg:col-span-7 lg:flex">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-border bg-white p-12 text-center text-sm font-semibold text-text-muted">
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
