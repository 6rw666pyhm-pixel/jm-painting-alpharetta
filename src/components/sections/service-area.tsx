import { MapPin } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { serviceAreaDisclaimer, serviceAreas } from "@/lib/content";

export function ServiceArea() {
  return (
    <section className="w-full bg-background py-20 sm:py-28" aria-label="Service area">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 text-center flex flex-col items-center gap-8">
        <Reveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            Serving Alpharetta &amp; Nearby Communities
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium text-foreground"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {area}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="text-xs text-muted-foreground/70 max-w-md">{serviceAreaDisclaimer}</p>
        </Reveal>
      </div>
    </section>
  );
}
