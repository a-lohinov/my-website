export const email = "alex@lohinov.com";

export const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/alex-lohinov/" },
  { name: "GitHub", href: "https://github.com/a-lohinov" },
  { name: "X", href: "https://x.com/reixxiie" },
] as const;

export const intro =
  "I'm Alex Lohinov, a product designer and design engineer based in Vilnius. I work on software for people who have a lot to get done, from Salesforce teams managing data to athletes preparing for race day.";

export const about = {
  lead: "I came to product design through software engineering. I'm drawn to complicated workflows and the small decisions that make them easier to use.",
  paragraphs: [
    "At Konexta, I designed Salesforce workflows for Valorx and contributed to the training and wearable setup experience at Roxfit. Working across those products taught me how much the context of use shapes the interface.",
    "At OptiHint, I worked on the company website, tested product flows and created patterns the team could reuse across pages.",
    "I like working through edge cases with engineers early. I prototype the interaction, write down what each state needs to communicate and stay involved as the design moves into code.",
    "Outside client work, I'm building Bind, a workspace for saving links, images and references. Away from my desk, I make time for training and books, and I like writing about the films I watch.",
  ],
};

export const projects = [
  {
    name: "Valorx",
    slug: "valorx",
    href: "/work/valorx",
    image: "/images/valorx.webp",
    imageWidth: 1280,
    imageHeight: 800,
    scope: "Spreadsheet-style data management for Salesforce",
    summary: "Personal grid views, permissions and configuration recovery",
    categories: ["Enterprise UX", "B2B SaaS", "Design system"],
  },
  {
    name: "Roxfit",
    slug: "roxfit",
    href: "/work/roxfit",
    image: "/images/roxfit.webp",
    imageWidth: 1400,
    imageHeight: 933,
    scope: "Training tools and wearable setup for hybrid fitness racing",
    summary: "A mobile app for planning workouts and tracking races",
    categories: ["Product", "Brand integration", "Product strategy"],
  },
] as const;

export const experience = [
  {
    name: "Konexta Agency",
    mark: "/images/konexta-mark.png",
    role: "Product designer",
    dates: "Aug 2024–Sep 2026",
  },
  {
    name: "OptiHint",
    mark: "/images/optihint-mark.png",
    role: "UI/UX designer",
    dates: "Oct 2023–Jul 2024",
  },
] as const;
