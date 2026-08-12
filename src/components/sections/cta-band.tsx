import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { business, ctaBand } from "@/lib/content";

export function CtaBand() {
  return (
    <section className="w-full bg-foreground text-background py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 text-center flex flex-col items-center gap-5">
        <Reveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight">
            {ctaBand.heading}
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="text-background/75 text-lg max-w-xl">{ctaBand.body}</p>
        </Reveal>
        <Reveal delay={150}>
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <Button size="lg" asChild className="font-semibold text-base">
              <a href="#contact">{ctaBand.primaryCta}</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="font-semibold text-base border-background/30 text-background hover:bg-background/10 hover:text-background"
            >
              <a href={business.phoneHref}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                {ctaBand.secondaryCta}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
