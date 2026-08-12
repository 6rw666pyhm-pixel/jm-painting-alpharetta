import Image from "next/image";
import { Check } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { whyChooseUs } from "@/lib/content";

export function WhyChooseUs() {
  return (
    <section className="w-full bg-background py-20 sm:py-28" aria-label="Why choose JM Painting">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg">
            <Image
              src={whyChooseUs.image.src}
              alt={whyChooseUs.image.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="flex flex-col gap-6 max-w-xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {whyChooseUs.heading}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{whyChooseUs.body}</p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {whyChooseUs.points.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
