import { Reveal } from "@/components/reveal";
import { about } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="w-full bg-background py-20 sm:py-28" aria-label="About">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 text-center flex flex-col items-center gap-6">
        <Reveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            {about.heading}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="flex flex-col gap-4">
            {about.body.map((paragraph) => (
              <p key={paragraph} className="text-lg text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
