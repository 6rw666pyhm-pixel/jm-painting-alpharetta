import { MapPin, MessageSquare, Sparkles, Star, type LucideIcon } from "lucide-react";

import { trustStrip } from "@/lib/content";

const ICONS: Record<(typeof trustStrip)[number]["icon"], LucideIcon> = {
  star: Star,
  "message-square": MessageSquare,
  "map-pin": MapPin,
  sparkles: Sparkles,
};

export function TrustBar() {
  return (
    <section className="w-full border-y border-border bg-muted/50" aria-label="Trust indicators">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {trustStrip.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <div key={item.label} className="flex items-center justify-center gap-2 text-center">
              <Icon className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <span className="text-sm font-medium text-foreground">{item.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
