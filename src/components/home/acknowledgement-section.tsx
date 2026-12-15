import { Quote } from "lucide-react";
import { Container } from "@/components/ui/container";

export function AcknowledgementSection() {
  return (
    <section
      id="acknowledgement"
      className="border-b border-border-light bg-white py-12 sm:py-16 lg:py-20"
    >
      <Container size="wide">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
          <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-accent/5" />

          <div className="relative flex flex-col items-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-accent">
              <Quote className="h-5 w-5" aria-hidden="true" />
            </div>

            <span className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-accent">
              A Special Acknowledgement
            </span>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Shri Narendra Mohan Gupta Ji
            </h2>

            <div className="mt-6 max-w-4xl space-y-4 text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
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

              <p className="font-semibold text-foreground">
                His experience is our foundation, his guidance is our strength,
                and his blessings inspire our future.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
