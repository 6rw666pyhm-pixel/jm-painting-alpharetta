/**
 * All business-specific copy and facts live here. Every factual claim
 * (services, reviews, service areas, address) is sourced from the brief —
 * nothing invented. Swap this file to reuse the template for another demo.
 */

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=80`;

export const business = {
  name: "JM Painting Alpharetta GA",
  shortName: "JM Painting",
  city: "Alpharetta",
  state: "GA",
  address: "10895 Pinewalk Forest Cir",
  addressCity: "Alpharetta, GA 30022",
  phoneDisplay: "(770) 378-7467",
  phoneHref: "tel:+17703787467",
  rating: 5.0,
  reviewCount: 60,
};

export const nav = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  headline: "Painting Done Right. From the First Brushstroke to the Final Detail.",
  subheadline:
    "Professional interior and exterior painting for homeowners throughout Alpharetta and surrounding communities.",
  primaryCta: "Get a Free Estimate",
  secondaryCta: `Call ${business.phoneDisplay}`,
  trustLine: `5.0 Rated • ${business.reviewCount}+ Customer Reviews`,
  image: {
    src: unsplash("photo-1632829882891-5047ccc421bc"),
    alt: "Bright, freshly painted living room in a modern home",
  },
  imageDisclaimer: "Illustrative image — not a JM Painting project photo.",
};

export const trustStrip = [
  { label: "5.0-Star Rated", icon: "star" as const },
  { label: `${business.reviewCount}+ Reviews`, icon: "message-square" as const },
  { label: "Local Alpharetta Service", icon: "map-pin" as const },
  { label: "Detail-Focused Work", icon: "sparkles" as const },
];

export type Service = {
  title: string;
  description: string;
  icon: "paintbrush" | "home" | "cabinet" | "fence" | "house-plus";
};

export const services: Service[] = [
  {
    title: "Interior Painting",
    description:
      "Refresh bedrooms, living spaces, hallways, ceilings, trim, and more with clean, precise finishes.",
    icon: "paintbrush",
  },
  {
    title: "Exterior Painting",
    description:
      "Give your home lasting curb appeal with professional preparation and exterior painting.",
    icon: "home",
  },
  {
    title: "Cabinet Painting",
    description:
      "Transform kitchens and bathrooms with carefully prepared and professionally painted cabinetry.",
    icon: "cabinet",
  },
  {
    title: "Decks & Fences",
    description:
      "Protect and refresh outdoor wood surfaces with painting and staining services.",
    icon: "fence",
  },
  {
    title: "Residential Painting",
    description:
      "From individual rooms to larger home projects, JM Painting provides careful, detail-focused painting.",
    icon: "house-plus",
  },
];

export type GalleryItem = {
  category: string;
  image: string;
  alt: string;
};

export const gallery: GalleryItem[] = [
  {
    category: "Interior",
    image: unsplash("photo-1634638415860-cef1aafb60c4"),
    alt: "Painted accent wall in a styled interior room",
  },
  {
    category: "Exterior",
    image: unsplash("photo-1688573156630-950f631f1c38"),
    alt: "Traditional home exterior with painted siding and trim",
  },
  {
    category: "Cabinets",
    image: unsplash("photo-1556594472-e9b933db923c"),
    alt: "White painted kitchen cabinetry",
  },
  {
    category: "Trim",
    image: unsplash("photo-1597966923267-938fed07d98e"),
    alt: "Close-up of painted white crown molding trim",
  },
  {
    category: "Decks",
    image: unsplash("photo-1632359552106-2599db65f51c"),
    alt: "Natural wood deck boards",
  },
  {
    category: "Whole-Home Refresh",
    image: unsplash("photo-1628745277862-bc0b2d68c50c"),
    alt: "Open-concept freshly painted kitchen and living space",
  },
];

export const galleryDisclaimer =
  "Demo imagery shown for design purposes. Final site would feature JM Painting's actual project photos.";

export const whyChooseUs = {
  heading: "Quality Work Without the Headache",
  body: "Your home deserves more than a rushed paint job. JM Painting focuses on careful preparation, clean execution, and the details that create a professional finish.",
  points: [
    "Careful preparation",
    "Attention to detail",
    "Respect for your home",
    "Straightforward communication",
  ],
  image: {
    src: unsplash("photo-1649083048770-82e8ffd80431"),
    alt: "Bright, freshly painted living room with vaulted ceiling",
  },
};

export type Review = {
  quote: string;
  stars: number;
};

export const reviews: Review[] = [
  {
    quote:
      "Customers frequently praise JM Painting for quality work, professionalism, and fair pricing.",
    stars: 5,
  },
  {
    quote: "Reviewers highlight careful workmanship and a smooth, respectful experience.",
    stars: 5,
  },
  {
    quote:
      "Cabinet-painting customers have specifically praised the quality of the finished work and attention to detail.",
    stars: 5,
  },
];

export const reviewsSummary = `${business.rating.toFixed(1)} average rating • ${business.reviewCount}+ public reviews`;

export const about = {
  heading: "Local Painting. Personal Attention.",
  body: [
    `${business.name} serves homeowners in Alpharetta and surrounding communities with interior and exterior painting services designed to improve and protect the spaces people live in every day.`,
    "From cabinet updates to larger residential projects, the focus is simple: thoughtful preparation, clean workmanship, and results homeowners can feel good about.",
  ],
};

export const process = [
  {
    number: "01",
    title: "Request an Estimate",
    description: "Tell us about your project and what you'd like painted.",
  },
  {
    number: "02",
    title: "Review the Project",
    description: "Discuss the space, scope, color goals, and expectations.",
  },
  {
    number: "03",
    title: "Professional Painting",
    description: "Careful preparation and painting with attention to the details.",
  },
  {
    number: "04",
    title: "Final Walkthrough",
    description: "Review the finished project and make sure everything looks right.",
  },
];

export const serviceAreas = [
  "Alpharetta",
  "Johns Creek",
  "Roswell",
  "Milton",
  "Cumming",
  "Duluth",
  "Suwanee",
];

export const serviceAreaDisclaimer =
  "Example service-area layout for the demo. Final locations would be confirmed with JM Painting.";

export const ctaBand = {
  heading: "Ready to Refresh Your Home?",
  body: "Tell us about your painting project and request an estimate.",
  primaryCta: "Request a Free Estimate",
  secondaryCta: `Call ${business.phoneDisplay}`,
};

export const contactForm = {
  heading: "Request Your Estimate",
  description: "Share a few details about your project and we'll follow up to schedule a visit.",
  projectTypes: ["Interior", "Exterior", "Cabinets", "Deck / Fence", "Other"],
  contactMethods: ["Phone", "Email", "Either"],
  submitLabel: "Request My Estimate",
  formNote: "This is a demo form and does not send data anywhere yet.",
  confirmation: {
    title: "Thanks — your request was received",
    body: "In a live version of this site, JM Painting would follow up shortly to schedule your estimate.",
  },
};

export const footer = {
  disclaimer:
    "Concept website created as a design demonstration. Business details sourced from publicly available listings and should be confirmed before publication.",
  concept: "Concept website created as a design demonstration.",
};
