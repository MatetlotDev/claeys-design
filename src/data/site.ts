import type { ImageMetadata } from "astro";

import bugg1 from "../assets/work/bugg-1.jpg";
import render2 from "../assets/work/render-2.png";
import screen1 from "../assets/work/screen-1.png";
import flower from "../assets/work/flower.jpg";
import render5 from "../assets/work/render-5.png";
import render1 from "../assets/work/render-1.png";

export const site = {
  name: "Claeys Design",
  location: "Belgium",
  tagline: "At the frontier between art, design, applied sciences & technology.",
  email: "claeys.design@gmail.com",
  phone: "+32 491 64 81 62",
  phoneHref: "+32491648162",
  base: "https://claeys-design.com",
};

export const nav = [
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  index: string;
  name: string;
  category: string;
  year: string;
  blurb: string;
  href: string;
  image: ImageMetadata;
  span?: "wide" | "tall";
};

export const projects: Project[] = [
  {
    index: "01",
    name: "BIKE43",
    category: "Mobility — Electric Bike",
    year: "2024",
    blurb:
      "A long-tail electric platform engineered for the short-and-mid commute. Modular, load-ready, unmistakably its own machine.",
    href: "https://claeys-design.com/bike43shortandmid",
    image: render2,
    span: "wide",
  },
  {
    index: "02",
    name: "BUGG Motion",
    category: "Micromobility — Vehicle Design",
    year: "2024",
    blurb:
      "Form language and motion study for a compact urban vehicle — sculpted volumes that read at a glance and at speed.",
    href: "https://claeys-design.com/buggmotion",
    image: bugg1,
  },
  {
    index: "03",
    name: "MOBI-1",
    category: "Mobility — Mobi-Coop",
    year: "2023",
    blurb:
      "A cooperative mobility concept brought from brief to prototype, balancing manufacturability with a clear point of view.",
    href: "https://claeys-design.com/mobi-coop-mobi-1",
    image: screen1,
  },
  {
    index: "04",
    name: "NEKTAR Motion",
    category: "Product — Motion & Identity",
    year: "2023",
    blurb:
      "Industrial design meeting motion and brand — a product story told through material, light and movement.",
    href: "https://claeys-design.com/nektarmotion",
    image: flower,
  },
  {
    index: "05",
    name: "HART",
    category: "Product Design",
    year: "2022",
    blurb:
      "Considered hardware where every surface earns its place — resolved for production without losing the idea.",
    href: "https://claeys-design.com/hart",
    image: render5,
  },
  {
    index: "06",
    name: "Mobitec",
    category: "Furniture — Industrial",
    year: "2021",
    blurb:
      "Design and development work for a Belgian furniture maker, translating craft heritage into contemporary product.",
    href: "https://claeys-design.com/mobitec",
    image: render1,
    span: "wide",
  },
];

export const capabilities = [
  {
    no: "01",
    title: "Strategy",
    text: "We observe and define before we draw. Research, positioning and a clear brief that gives the work a reason to exist.",
    tags: ["Research", "Positioning", "Concept"],
  },
  {
    no: "02",
    title: "Design",
    text: "Industrial and product design from sketch to surfaced model — form, ergonomics and detail resolved with intent.",
    tags: ["Industrial Design", "CMF", "Ergonomics"],
  },
  {
    no: "03",
    title: "Development",
    text: "Engineering-aware design: prototyping, CAD and the technical groundwork that carries an idea to production.",
    tags: ["CAD", "Prototyping", "Production"],
  },
  {
    no: "04",
    title: "Brand",
    text: "Identity, motion and the visual system around the product — so the object and its story speak the same language.",
    tags: ["Identity", "Motion", "Art Direction"],
  },
];

export const process = [
  "Observe",
  "Define",
  "Brainstorm",
  "Design",
  "Prototype",
  "Optimise",
  "Attract",
  "Launch",
];
