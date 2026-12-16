import type { Metadata } from "next";
import { PortfolioCaseStudy, type CaseStudy } from "../components";
import { ValorxConstraintArt, ValorxGoalArt, ValorxModelArt, ValorxUsersArt, valorxTheme } from "./context-art";
import { assets, recordings } from "./assets";

const description = "Product design case study for Valorx Wave: permissions, personal grids and backup & restore for a spreadsheet workspace on Salesforce.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lohinov.com"),
  title: "Valorx Wave enterprise product design | Oleksandr Lohinov",
  description,
  alternates: { canonical: "/work/valorx" },
  openGraph: {
    type: "article",
    title: "Valorx Wave enterprise product design",
    description,
    url: "/work/valorx",
    images: [{ ...assets.heroGrid, url: assets.heroGrid.src }],
  },
  twitter: { card: "summary_large_image" },
};

const study: CaseStudy = {
  name: "VALORX",
  productName: "Valorx Wave",
  summary: "Making shared Salesforce grids safe to personalise, publish and restore.",
  description: "I designed Wave’s configuration layer: access, personal grids and recovery.",
  path: "/work/valorx",
  services: ["Enterprise UX", "Data visualization", "Interaction design"],
  overview: "I designed how Salesforce teams manage shared grids in Valorx Wave. People can save a personal view without changing what their teammates see. Administrators can set permissions before publishing and resolve conflicts when restoring a backup.",
  metadata: [
    { label: "Role", value: "Product designer" },
    { label: "Scope", value: "Permissions, personal grids, restore" },
    { label: "Platform", value: "Salesforce, Chrome and Edge" },
    { label: "Status", value: "Live commercial product" },
  ],
  hero: assets.heroGrid,
  heroOverlay: assets.massModifier,
  narrative: {
    executive: {
      problem: "Teams shared one grid, but people needed their own views and admins needed safe publishing and recovery.",
      role: "Product designer at Konexta. End-to-end UI/UX for permissions, personal grids and backup & restore.",
      result: "Shipped in Wave Embedded v18–v19 and Browser Extension v46.",
    },
    context: {
      title: "A spreadsheet workspace on top of Salesforce.",
      description: "Admins build and publish grids. Sales and RevOps teams edit records in them every day.",
      theme: valorxTheme,
      facts: [
        { label: "Model", value: "B2B SaaS on AppExchange", art: <ValorxModelArt /> },
        { label: "Users", value: "Admins, RevOps, sales", art: <ValorxUsersArt /> },
        { label: "Goal", value: "Shared grids people can adapt", art: <ValorxGoalArt /> },
        { label: "Constraint", value: "Salesforce owns data and access", art: <ValorxConstraintArt /> },
      ],
    },
    problem: {
      title: "One grid, many people, no safe way to change it.",
      description: "Editing a shared grid changed it for everyone, access settings were scattered, and a restore could silently collide with existing grids.",
      media: recordings.bulkEdit,
    },
    exploration: {
      title: "Three questions shaped the work.",
      description: "The test for every option: does the person know what their action affects?",
      tradeoffs: [
        {
          id: "personal-copy",
          question: "How should someone adapt a shared grid?",
          options: [
            { title: "Edit the Global Grid directly", status: "Rejected", description: "Fast, but one person’s column change reaches the whole team." },
            { title: "Detached duplicate", status: "Rejected", description: "Safe, but it loses its link to the source and clutters the picker." },
            { title: "Personal copy under its parent", status: "Chosen", description: "Grouped with the Global Grid, so origin is visible. More states to design, but the shared grid stays authoritative." },
          ],
        },
        {
          id: "permissions-placement",
          question: "Where should access be decided?",
          options: [
            { title: "Share from the runtime grid", status: "Rejected", description: "Close to the work, but mixes publishing with daily editing." },
            { title: "Live preview below each setting", status: "Explored", description: "Shows the effect of a choice without leaving the step. It shaped the step structure." },
            { title: "Dedicated Permissions step", status: "Chosen", description: "Users, permission sets and profiles in one place. Admins set access once; users edit records daily." },
          ],
        },
        {
          id: "restore-conflicts",
          question: "What if a restored grid already exists?",
          options: [
            { title: "One rule for the whole batch", status: "Rejected", description: "Quick, but an Overwrite applied to every grid can destroy unreviewed work." },
            { title: "Decisions inside the results", status: "Rejected", description: "Mixes what already happened with what still needs input." },
            { title: "Decide per row, then report", status: "Chosen", description: "Copy, Overwrite or Skip on each duplicate. More clicks, but an overwrite is hard to undo." },
          ],
        },
      ],
    },
    system: {
      title: "States that build trust.",
      cases: [
        { title: "Ten-copy limit", description: "Visible before it blocks." },
        { title: "Deleting a parent grid", description: "Separate confirmation that names affected copies." },
        { title: "Duplicate on restore", description: "Copy, overwrite or skip on each row." },
        { title: "Partial success", description: "Status and message per grid." },
      ],
      media: [assets.gridPicker, assets.restoreConflict, assets.restoreResult],
    },
    validation: {
      title: "Shipped. Feature metrics still to be defined.",
      description: "Valorx’s figures describe the whole product, not my flows alone.",
      signals: [
        { title: "Personal grid adoption" },
        { title: "Restores without support" },
        { title: "Access-related tickets" },
      ],
    },
    reflection: {
      title: "What I would do differently.",
      items: [
        { title: "Agree on metrics before handoff", description: "So my flows, not only the product, could be measured." },
        { title: "Prototype restore with real backups", description: "Real orgs have more conflicts than sample data." },
      ],
    },
  },
  stats: {
    id: "product-impact",
    label: "Reported product outcomes",
    items: [
      { value: "5–10×", label: "Faster mass edits vs. native Salesforce", source: "Swoop", href: "https://www.valorx.com/case-studies/swoop" },
      { value: "75%", label: "Shorter monthly forecast cycle", source: "CMC", href: "https://www.valorx.com/case-studies/cmc-commercial-metals-company" },
      { value: "2 → 65", label: "Active grids, 2023–2026", source: "NVIDIA", href: "https://www.valorx.com/case-studies/nvidia-with-valorx-wave" },
      { value: "7 → 27", label: "Active grids, 2024–2026", source: "Qualcomm", href: "https://www.valorx.com/case-studies/qualcomm-wave" },
    ],
    note: "Reported by Valorx for Wave as a whole.",
  },
  architecture: {
    illustration: assets.productArchitecture,
    labels: ["Wave Embedded", "Wave Browser Extension"],
  },
  decisions: [
    {
      id: "personal-grids",
      title: "One shared grid, room for personal work.",
      description: "A personal copy sits under its parent in the picker, so its origin is always visible. Creating and sharing it depends on permissions.",
      media: recordings.personalGrid,
    },
    {
      id: "configuration",
      title: "Decide access in one place before publishing.",
      description: "A dedicated Grid Wizard step groups users, permission sets and profiles. The runtime grid stays focused on records.",
      media: [assets.wizardStart, assets.permissions],
    },
    {
      id: "recovery",
      title: "Keep the restore decision on the affected grid.",
      description: "Create new copy, Overwrite and Skip sit on each duplicate. Results come after, in Restore Details.",
      media: recordings.restoreGrid,
    },
  ],
  website: { href: "https://www.valorx.com/", label: "Valorx official website" },
  next: { href: "/work/roxfit", name: "Roxfit" },
};

export default function ValorxCaseStudy() {
  return <PortfolioCaseStudy study={study} />;
}
