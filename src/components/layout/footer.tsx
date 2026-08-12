import { MapPin, Paintbrush, Phone } from "lucide-react";

import { business, footer, nav } from "@/lib/content";

export function Footer() {
  return (
    <footer className="w-full bg-foreground text-background/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-3 gap-10">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 font-heading text-lg font-semibold text-background">
            <Paintbrush className="h-4 w-4 text-primary" aria-hidden="true" />
            {business.name}
          </div>
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              {business.address}
              <br />
              {business.addressCity}
            </span>
          </div>
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 text-sm hover:text-background transition-colors"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {business.phoneDisplay}
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold text-background">Navigation</span>
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm hover:text-background transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold text-background">About This Site</span>
          <p className="text-xs leading-relaxed text-background/60">{footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
