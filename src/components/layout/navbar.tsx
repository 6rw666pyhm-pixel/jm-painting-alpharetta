"use client";

import { useState } from "react";
import { Menu, Paintbrush, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { nav } from "@/lib/content";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 py-4">
        <a href="#top" className="flex items-center gap-2 shrink-0">
          <Paintbrush className="h-5 w-5 text-primary" aria-hidden="true" />
          <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
            JM Painting
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild className="font-semibold">
            <a href="#contact">Get a Free Estimate</a>
          </Button>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-foreground"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background px-4 sm:px-8 py-6 flex flex-col gap-5">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Button asChild className="font-semibold w-full mt-2" onClick={() => setOpen(false)}>
            <a href="#contact">Get a Free Estimate</a>
          </Button>
        </div>
      )}
    </header>
  );
}
