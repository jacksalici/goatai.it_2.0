import type { JourneyArtName } from "@/components/journey-art";

export const navLinks = [
  { label: "Research", href: "/research" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
];

/** Hero labels: x / y are fractions of the box (0–1), snapped to the nearest dot. */
export const capabilities = [
  { text: "Computer Vision", x: 0.55, y: 0.12 },
  { text: "Behavior Understanding", x: 0.32, y: 0.38 },
  { text: "Deep Learning", x: 0.87, y: 0.42 },
  { text: "Deep Monitoring", x: 0.61, y: 0.7 },
  { text: "AI consulting", x: 0.21, y: 0.82 },
  { text: "Industry 4.0", x: 0.1, y: 0.22 },
  { text: "Image Processing", x: 0.9, y: 0.88 },
  { text: "Machine Learning", x: 0.42, y: 0.6 },
  { text: "Safety", x: 0.74, y: 0.22 },
];

/** "How we work" trail on the home page: one station per step, in order. */
export const journey: {
  label: string;
  title: string;
  body: string;
  art?: JourneyArtName;
  /** A fork in the trail: the step splits into these paths. */
  paths?: { label: string; title: string; body: string; art: JourneyArtName }[];
}[] = [
  {
    label: "Listen",
    title: "We start from your problem, not from a model.",
    body: "A real conversation with the engineers who will build it: your process, your data and what a good result looks like to you.",
    art: "listen",
  },
  {
    label: "Prove",
    title: "We prove it before we build it.",
    body: "A feasibility study on your own data, then a working prototype. If the data says no, we tell you, before anyone has spent real money.",
    art: "prove",
  },
  {
    label: "Build",
    title: "Then we choose the way up.",
    body: "Most problems need proven AI fitted to the way you already work. A few need something new. We do both.",
    paths: [
      {
        label: "Adapt",
        title: "AI in your pipeline",
        body: "We fit proven models to your cameras, your software and your people, so nothing has to be torn down.",
        art: "adapt",
      },
      {
        label: "Invent",
        title: "Models that don't exist yet",
        body: "When nothing off the shelf fits, we design new ones, with twenty years of university research behind us.",
        art: "invent",
      },
    ],
  },
  {
    label: "Scale",
    title: "We take it to production.",
    body: "From prototype to an industrial system that runs on every line and every shift. We stay to keep it working as your data changes.",
    art: "scale",
  },
];

export const suggestions = [
  "Run a feasibility study",
  "Build a prototype",
  "Talk to a human",
];

export const footerColumns = [
  {
    title: "Solutions",
    links: [
      { label: "How we work", href: "/#how-we-work" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Research", href: "/research" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const contact = {
  email: "info@goatai.it",
  phone: "+39 059 2058776",
  phoneHref: "tel:+390592058776",
  address: "Via Vivarelli 2, 41125 Modena, Italy",
};
