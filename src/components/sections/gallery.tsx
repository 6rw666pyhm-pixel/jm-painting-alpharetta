import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { gallery, galleryDisclaimer } from "@/lib/content";

const SPAN_CLASSES = [
  "sm:row-span-2",
  "",
  "",
  "sm:row-span-2",
  "",
  "",
];

export function Gallery() {
  return (
    <section id="work" className="w-full bg-muted/40 py-20 sm:py-28" aria-label="Project gallery">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-10">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mb-3">
              See the Difference
            </h2>
            <p className="text-sm text-muted-foreground">{galleryDisclaimer}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 auto-rows-[180px] sm:auto-rows-[220px] gap-3 sm:gap-4">
          {gallery.map((item, i) => (
            <Reveal
              key={item.category}
              delay={i * 60}
              className={`relative overflow-hidden rounded-lg group ${SPAN_CLASSES[i] ?? ""}`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute bottom-3 left-3 text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-1 group-hover:translate-y-0">
                {item.category}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
