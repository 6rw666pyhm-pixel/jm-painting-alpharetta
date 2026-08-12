import { Reveal } from "@/components/reveal";
import { process } from "@/lib/content";

export function Process() {
  return (
    <section className="w-full bg-muted/40 py-20 sm:py-28" aria-label="Our process">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mb-14 text-center">
            A Simple Painting Process
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
          {process.map((step, i) => (
            <Reveal key={step.number} delay={i * 90}>
              <div className="relative flex flex-col gap-3 pl-0">
                <span className="font-heading text-4xl font-semibold text-primary/30">
                  {step.number}
                </span>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
                {i < process.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-6 -right-3 w-6 h-px bg-border"
                    aria-hidden="true"
                  />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
