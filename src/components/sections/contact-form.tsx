"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/reveal";
import { business, contactForm } from "@/lib/content";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="w-full bg-muted/40 py-20 sm:py-28" aria-label="Contact">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <Reveal>
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mb-4">
                {contactForm.heading}
              </h2>
              <p className="text-lg text-muted-foreground">{contactForm.description}</p>
            </div>

            <div className="flex flex-col gap-5">
              <a
                href={business.phoneHref}
                className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                {business.phoneDisplay}
              </a>
              <div className="flex items-start gap-3 text-foreground">
                <MapPin className="h-5 w-5 text-primary mt-0.5" aria-hidden="true" />
                <div>
                  <p>{business.address}</p>
                  <p className="text-muted-foreground text-sm">{business.addressCity}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="bg-card border border-border rounded-lg p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="flex flex-col items-center text-center gap-3 py-10">
                <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden="true" />
                <h3 className="font-heading text-xl font-semibold">
                  {contactForm.confirmation.title}
                </h3>
                <p className="text-muted-foreground text-sm max-w-xs">
                  {contactForm.confirmation.body}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" placeholder="Jane Smith" required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="(770) 555-0100"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="jane@example.com" required />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="project-type">Project Type</Label>
                    <Select name="projectType">
                      <SelectTrigger id="project-type" className="w-full">
                        <SelectValue placeholder="Select a project type" />
                      </SelectTrigger>
                      <SelectContent>
                        {contactForm.projectTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contact-method">Preferred Contact Method</Label>
                    <Select name="contactMethod">
                      <SelectTrigger id="contact-method" className="w-full">
                        <SelectValue placeholder="Select a method" />
                      </SelectTrigger>
                      <SelectContent>
                        {contactForm.contactMethods.map((method) => (
                          <SelectItem key={method} value={method}>
                            {method}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="description">Project Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Tell us about the space, size, and what you'd like painted."
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full font-semibold">
                  {contactForm.submitLabel}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  {contactForm.formNote}
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
