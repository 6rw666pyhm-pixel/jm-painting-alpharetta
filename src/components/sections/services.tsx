import {
  ChevronRight,
  DoorClosed,
  Fence,
  Home,
  HousePlus,
  Paintbrush,
  type LucideIcon,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { services, type Service } from "@/lib/content";

const ICONS: Record<Service["icon"], LucideIcon> = {
  paintbrush: Paintbrush,
  home: Home,
  cabinet: DoorClosed,
  fence: Fence,
  "house-plus": HousePlus,
};

export function Services() {
  return (
    <section id="services" className="w-full bg-background py-20 sm:py-28" aria-label="Services">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mb-4">
              Painting Services Built Around Your Home
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal key={service.title} delay={i * 75}>
                <Card className="rounded-lg h-full group hover:shadow-lg transition-shadow duration-250">
                  <CardContent className="flex flex-col gap-4 h-full">
                    <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {service.description}
                    </p>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-1.5 transition-all"
                    >
                      Learn More
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
