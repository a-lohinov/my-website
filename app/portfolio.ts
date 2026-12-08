import type { PortfolioImage } from "./portfolio-image";
import { assets as careCoursesAssets, coverScreens as careCoursesScreens } from "./work/care-courses/assets";
import { assets as mobilerizAssets, coverScreens as mobilerizScreens } from "./work/mobileriz/assets";

export const email = "alex@lohinov.com";

export const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/alex-lohinov/" },
  { name: "GitHub", href: "https://github.com/a-lohinov" },
  { name: "X", href: "https://x.com/reixxiie" },
] as const;

export const intro =
  "I'm Alex Lohinov, a product designer and design engineer based in Vilnius. I design enterprise SaaS, data-intensive workflows and cross-platform products, turning complex business requirements into interfaces teams can rely on.";

export const about = [
  "I came to product design through software engineering. Today I combine product thinking, interaction design, design systems and AI-assisted development to make complex work feel simple and to keep it scalable as a product grows.",
  "At Konexta, I designed complex enterprise workflows for Valorx, a spreadsheet workspace on Salesforce: permissions, personal grid views and configuration recovery. For Roxfit, I designed cross-platform experiences across iOS and Apple Watch, from workout planning to wearable setup and result sync.",
  "Also at Konexta, I designed Mobileriz, a mobile workspace for marketplace sellers, and CareCourses, a learning platform for care teams. Before that, at OptiHint, I designed the company website, validated product flows and established reusable patterns the team could build on.",
  "I collaborate with engineers from the first sketch. I explore technical constraints early, define what every state needs to communicate and build functional prototypes, often with AI-assisted development, so ideas can be tested before they are specified.",
  "Outside client work, I'm building Bind, a workspace for saving links, images and references. Away from my desk, I make time for training and books, and I like writing about the films I watch.",
];

type Project = {
  name: string;
  href: string;
  image: PortfolioImage;
  coverScreens?: readonly PortfolioImage[];
  scope: string;
  summary: string;
  categories: readonly string[];
};

export const projects: readonly Project[] = [
  {
    name: "Valorx",
    href: "/work/valorx",
    image: { src: "/images/reference/valorx-cover.jpg", width: 1200, height: 750, alt: "" },
    scope: "Spreadsheet-style data management for Salesforce",
    summary: "Personal grid views, permissions and configuration recovery",
    categories: ["Enterprise UX", "B2B SaaS", "Design system"],
  },
  {
    name: "Roxfit",
    href: "/work/roxfit",
    image: { src: "/images/reference/roxfit-cover.jpg", width: 1200, height: 800, alt: "" },
    scope: "Training and wearables for hybrid fitness racing",
    summary: "Workout planning, Apple Watch setup and result sync",
    categories: ["Mobile UX", "Wearables"],
  },
  {
    name: "Mobileriz",
    href: "/work/mobileriz",
    image: mobilerizAssets.packingTable,
    coverScreens: mobilerizScreens,
    scope: "Mobile workspace for marketplace sellers",
    summary: "Sales analytics, inventory and order fulfillment across stores",
    categories: ["Mobile UX", "E-commerce"],
  },
  {
    name: "CareCourses",
    href: "/work/care-courses",
    image: careCoursesAssets.studyDesk,
    coverScreens: careCoursesScreens,
    scope: "Training and progress tracking for care teams",
    summary: "Mobile lessons, course progress and team oversight",
    categories: ["Responsive UX", "Learning platform"],
  },
];

export const experience = [
  {
    name: "Konexta Agency",
    mark: "/images/reference/konexta.png",
    role: "Product designer",
    dates: "Aug 2024–Sep 2026",
  },
  {
    name: "OptiHint",
    mark: "/images/reference/optihint.png",
    role: "UI/UX designer",
    dates: "Oct 2023–Jul 2024",
  },
] as const;
