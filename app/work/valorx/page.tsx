import type { Metadata } from "next";
import { PortfolioCaseStudy, type CaseStudy } from "../components";
import { assets, recordings } from "./assets";

const description = "An enterprise UI/UX design case study for Valorx Wave, a spreadsheet interface for Salesforce.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lohinov.com"),
  title: "Valorx Wave enterprise product design | Alex Lohinov",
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
  summary: "Spreadsheet interactions for complex Salesforce work.",
  description: "Designing a workspace where teams can configure, edit and review CRM data at scale.",
  metadata: [
    { label: "Role", value: "UI/UX designer" },
    { label: "Scope", value: "End-to-end product design" },
    { label: "Industry", value: "Enterprise software / CRM" },
    { label: "Product", value: "B2B SaaS" },
    { label: "Platform", value: "Salesforce app, Chrome and Edge" },
    { label: "Status", value: "Live commercial product" },
  ],
  hero: assets.heroGrid,
  heroOverlay: assets.massModifier,
  stats: {
    id: "product-impact",
    label: "Product impact",
    items: [
      { value: "5–10×", label: "Faster mass edits vs. native Salesforce", source: "Swoop customer story", href: "https://www.valorx.com/case-studies/swoop" },
      { value: "75%", label: "Shorter monthly forecast cycle", source: "CMC customer story", href: "https://www.valorx.com/case-studies/cmc-commercial-metals-company" },
      { value: "2 → 65", label: "Active grids from 2023 to 2026", source: "NVIDIA customer story", href: "https://www.valorx.com/case-studies/nvidia-with-valorx-wave" },
      { value: "7 → 27", label: "Active grids from 2024 to 2026", source: "Qualcomm customer story", href: "https://www.valorx.com/case-studies/qualcomm-wave" },
    ],
    note: "Customer outcomes reported by Valorx for deployments of Wave.",
  },
  challenge: {
    title: "Make dense data manageable.",
    description: "Editing across Salesforce records can turn a single operation into several page visits. A grid reduces that movement, but it also puts many fields, types and actions on screen together.",
    image: assets.workspaceGrid,
    caption: "The Wave grid brings Salesforce records into one workspace.",
  },
  architecture: {
    introduction: "The same Salesforce data is available in two workspaces: Wave Embedded and the Wave Browser Extension for Chrome and Edge.",
    illustration: assets.productArchitecture,
    labels: ["Wave Embedded", "Wave Browser Extension"],
  },
  workflow: {
    introduction: "A typical bulk update, from opening a grid to reviewing and saving changes.",
    illustration: assets.coreWorkflow,
    labels: ["Access data", "Organize records", "Edit in bulk", "Review changes", "Save updates"],
  },
  decisions: [
    {
      id: "grid-interaction",
      title: "A spreadsheet model, with CRM constraints.",
      description: "A range selection can replace several record visits, but it has to remain clear which records and which field the next operation affects. Wave supports inline editing, copy and paste, drag-fill and a Mass Modifier above the working grid.",
      media: recordings.bulkEdit,
      caption: "Mass Modifier updates the selected records in one operation.",
    },
    {
      id: "review-and-validation",
      title: "Make the consequences of Save visible.",
      description: "Preview Changes makes the difference between the original and pending value visible. Users can revert specific pending edits there. After Save, the summary and cell-level feedback show which updates Salesforce accepted.",
      media: recordings.reviewChanges,
      caption: "Compare pending changes, revert one item, then save the remaining edits.",
    },
  ],
  outcome: {
    title: "A released workspace for enterprise CRM operations.",
    description: "Wave brings editing, review and configuration into a spreadsheet-like workflow on top of Salesforce. The documented customer deployments show its use in pipeline operations, forecasting and field operations.",
  },
  next: { href: "/work/roxfit", name: "Roxfit" },
};

export default function ValorxCaseStudy() {
  return <PortfolioCaseStudy study={study} />;
}
