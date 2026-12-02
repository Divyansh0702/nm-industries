"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MessageSquare, MapPin, ArrowRight, CheckCircle2, Tag } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product") || "";
  const brandParam = searchParams.get("brand") || "";
  const categoryParam = searchParams.get("category") || "";

  const [productName, setProductName] = useState(productParam);
  const [selectedCategory, setSelectedCategory] = useState("Cutting Wheels");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (productParam) {
      setProductName(productParam);
      setMessage(
        `I would like to enquire about availability, technical specifications, and quotation for ${productParam}.`
      );
    } else if (brandParam) {
      setMessage(`I am interested in products from the ${brandParam} range.`);
    } else if (categoryParam) {
      setMessage(`I would like to enquire about products in the ${categoryParam} category.`);
    }
  }, [productParam, brandParam, categoryParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl border border-white/20 bg-white p-6 sm:p-10 text-foreground shadow-2xl">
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
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                Your Name / Contact Person *
              </label>
              <input
                type="text"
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
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Specify workpiece metals, required dimensions, grit sizes, estimated quantities, or application challenges..."
              className="mt-1.5 w-full rounded-md border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
            />
          </div>

          <div className="pt-2">
            <Button type="submit" variant="accent" size="lg" className="w-full font-bold shadow-md">
              <span>Submit B2B Enquiry</span>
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
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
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
                <div className="flex items-start gap-4 rounded-xl border border-border bg-white p-5 shadow-xs">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-white shadow-xs">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                      Phone Enquiry
                    </h3>
                    <p className="text-sm font-bold text-foreground mt-0.5">
                      Direct Sales Line (Configurable)
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      Monday to Saturday, 9:00 AM – 6:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-border bg-white p-5 shadow-xs">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-xs">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                      WhatsApp Channel
                    </h3>
                    <p className="text-sm font-bold text-foreground mt-0.5">
                      Instant Product Support (Configurable)
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      Fast mobile quotations and spec sheets
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-border bg-white p-5 shadow-xs">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-xs">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                      Email Inquiries
                    </h3>
                    <p className="text-sm font-bold text-foreground mt-0.5">
                      info@nmindustries.com (Configurable)
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      Direct response within 24 business hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-border bg-white p-5 shadow-xs">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                      Industrial Supply
                    </h3>
                    <p className="text-sm font-bold text-foreground mt-0.5">
                      Industrial Distribution Network (Configurable)
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      Supplying fabrication workshops & manufacturing plants
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form Wrapped in Suspense */}
            <div className="lg:col-span-7">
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
