import { Quote, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { reviews, reviewsSummary } from "@/lib/content";

export function Reviews() {
  return (
    <section id="reviews" className="w-full bg-muted/40 py-20 sm:py-28" aria-label="Reviews">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              What Local Customers Are Saying
            </h2>
            <p className="text-sm font-medium text-muted-foreground">{reviewsSummary}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, i) => (
            <Reveal key={review.quote} delay={i * 80}>
              <Card className="rounded-lg h-full">
                <CardContent className="flex flex-col gap-4 h-full">
                  <Quote className="h-6 w-6 text-primary/40" aria-hidden="true" />
                  <div className="flex gap-0.5" aria-hidden="true">
                    {Array.from({ length: review.stars }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-star fill-star" />
                    ))}
                  </div>
                  <p className="text-foreground leading-relaxed flex-1">{review.quote}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="flex justify-center">
          <Button variant="outline" size="lg" asChild className="font-semibold">
            <a href="#">View More Reviews</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
