# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** JM Painting Alpharetta
**Generated:** 2026-08-11 19:38:54
**Category:** Luxury/Premium Brand

---

## Global Rules

> **Note:** Auto-match returned "Liquid Glass" (morphing blur, iridescent) and generic orange/blue SaaS colors — wrong for a premium local painting company and directly contradicts the brief's "avoid flashy animations/SaaS aesthetics." Palette and style below were hand-tuned instead, sourced from the `color`/`typography`/`style` domains' editorial/luxury-serif results.

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary (clay/terracotta CTA) | `#A15C34` | `--color-primary` |
| Primary Hover | `#8B4C2A` | `--color-primary-hover` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary (muted olive accent) | `#6E6A4E` | `--color-secondary` |
| Star Rating (antique gold) | `#C9963E` | `--color-star` |
| Background (warm off-white) | `#F6F1E9` | `--color-background` |
| Foreground (charcoal) | `#24211E` | `--color-foreground` |
| Card | `#FFFDF9` | `--color-card` |
| Muted (alt section bg) | `#EFE8DC` | `--color-muted` |
| Muted Foreground | `#6B655C` | `--color-muted-foreground` |
| Border | `#E3D9C8` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| Ring | `#A15C34` | `--color-ring` |

**Color Notes:** Charcoal + warm cream for the premium/editorial base; muted clay/terracotta as the single CTA accent (evokes a paint swatch without being literal); olive reserved for small secondary accents. No blue, no saturated orange — avoids the generic SaaS palette.

### Typography

- **Heading Font:** Playfair Display (elegant serif)
- **Body Font:** Inter (clean modern sans)
- **Mood:** elegant, luxury, sophisticated, timeless, premium, editorial
- **Google Fonts:** [Playfair Display + Inter](https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap');
```

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #A15C34;
  color: white;
  padding: 12px 28px;
  border-radius: 6px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  background: #8B4C2A;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #24211E;
  border: 1.5px solid #24211E;
  padding: 12px 28px;
  border-radius: 6px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #FFFDF9;
  border-radius: 8px;
  padding: 28px;
  box-shadow: var(--shadow-md);
  transition: all 250ms ease;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-3px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E3D9C8;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #A15C34;
  outline: none;
  box-shadow: 0 0 0 3px #A15C3420;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Editorial / Craftsman-Premium (hand-selected blend of "Editorial Grid" + "Hero-Centric Design" from the style domain)

**Keywords:** Large impactful imagery, generous whitespace, elegant serif headlines, subtle reveal-on-scroll, print-inspired hierarchy, restrained motion

**Best For:** Premium local trades/services, craftsmanship-focused brands, high-end residential services

**Key Effects:** Fade/slide reveal on scroll (one-time, subtle, 400-500ms ease-out), smooth hover states (150-250ms), NO morphing/blur/parallax/glass effects — explicitly avoided per brief.

### Page Pattern

**Pattern Name:** Hero > Trust Strip > Services > Gallery > Why Choose Us > Reviews > About > Process > Service Area > CTA Band > Contact > Footer

- **CTA Placement:** Hero (primary), repeated in nav, after trust strip implicitly, CTA band before contact, and contact form itself
- **Section Order:** matches brief exactly — see content.ts for copy

---

## Anti-Patterns (Do NOT Use)

- ❌ Cheap visuals
- ❌ Fast animations

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
