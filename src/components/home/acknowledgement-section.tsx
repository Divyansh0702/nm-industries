import { Quote } from "lucide-react";
import { Container } from "@/components/ui/container";

export function AcknowledgementSection() {
  return (
    <section
      id="acknowledgement"
      className="border-b border-border-light bg-white py-14 sm:py-18 lg:py-22"
    >
      <Container size="wide">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-white via-white to-surface-subtle p-8 sm:p-10 lg:p-14 shadow-[var(--shadow-md)]">
          {/* Top Accent Line */}
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/5 blur-2xl" />
          <div className="pointer-events-none absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-primary/5 blur-2xl" />

          <div className="relative flex flex-col items-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent shadow-2xs">
              <Quote className="h-5 w-5" aria-hidden="true" />
            </div>

            <span className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              A Special Acknowledgement
            </span>

            <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Shri Narendra Mohan Gupta Ji
            </h2>

            <div className="mt-6 max-w-3xl space-y-4 text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
              <p>
                We extend our heartfelt gratitude to Shri Narendra Mohan Gupta Ji,
                whose invaluable experience, visionary guidance and continued
                blessings have been instrumental in shaping our journey in the
                abrasives industry.
              </p>

              <p>
                His knowledge, dedication and business vision continue to inspire
                us to strive for excellence, build lasting relationships and
                establish NM Industries Nexus Mechanism as a leading name in the
                abrasives industry.
              </p>

              <p className="pt-2 font-heading text-base sm:text-lg font-bold text-primary">
                &ldquo;His experience is our foundation, his guidance is our strength,
                and his blessings inspire our future.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
