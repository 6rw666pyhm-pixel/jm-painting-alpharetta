import Image from "next/image";
import { Phone, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { business, hero } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative w-full bg-background" aria-label="Hero">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center px-4 sm:px-8 py-16 sm:py-24 lg:py-28">
        <Reveal>
          <div className="flex flex-col gap-6 max-w-xl">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.1] tracking-tight text-foreground">
              {hero.headline}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <Button size="lg" asChild className="font-semibold text-base">
                <a href="#contact">{hero.primaryCta}</a>
              </Button>
              <Button size="lg" variant="outline" asChild className="font-semibold text-base">
                <a href={business.phoneHref}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {hero.secondaryCta}
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-star fill-star" />
                ))}
              </span>
              <span>{hero.trustLine}</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-xl">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground/70 text-right">
              {hero.imageDisclaimer}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
