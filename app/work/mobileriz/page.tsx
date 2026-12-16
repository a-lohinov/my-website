import type { Metadata } from "next";
import { PortfolioCaseStudy, type CaseStudy } from "../components";
import { MobilerizConstraintArt, MobilerizGoalArt, MobilerizModelArt, MobilerizUsersArt, mobilerizTheme } from "./context-art";
import { assets, coverScreens } from "./assets";

const description = "A product design case study on Mobileriz, a mobile workspace for sellers across Turkey's marketplaces.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lohinov.com"),
  title: "Mobileriz product design case study | Oleksandr Lohinov",
  description,
  alternates: { canonical: "/work/mobileriz" },
  openGraph: {
    type: "article",
    title: "Mobileriz product design case study",
    description,
    url: "/work/mobileriz",
    images: [{ ...assets.packingTable, url: assets.packingTable.src }],
  },
  twitter: { card: "summary_large_image" },
};

const study: CaseStudy = {
  name: "MOBILERIZ",
  productName: "Mobileriz",
  summary: "One mobile workspace for sellers across marketplaces.",
  description: "Orders, stock and sales from Trendyol, Hepsiburada and Çiçeksepeti in one app.",
  path: "/work/mobileriz",
  services: ["Mobile app design", "Data visualization", "Interaction design"],
  overview: "I designed a mobile workspace for sellers managing orders across Trendyol, Hepsiburada and Çiçeksepeti. Sellers can compare sales, check stock and open an order that needs attention without switching between marketplace apps.",
  metadata: [
    { label: "Role", value: "Product designer" },
    { label: "Scope", value: "Dashboard, catalog, orders" },
    { label: "Platform", value: "iOS and Android" },
    { label: "Status", value: "Pre-launch" },
  ],
  hero: assets.packingTable,
  heroScreens: coverScreens,
  narrative: {
    executive: {
      problem: "Sellers manage each marketplace in its own panel. They needed one phone view to see the business and act on it.",
      role: "Product designer at Konexta. Designed the dashboard, catalog and order flows.",
      result: "Announced for iOS and Android. Screens are public on the product site.",
    },
    context: {
      title: "A control room for multi-marketplace sellers.",
      description: "Three seller panels become one app.",
      theme: mobilerizTheme,
      facts: [
        { label: "Model", value: "B2B tool for sellers", art: <MobilerizModelArt /> },
        { label: "Users", value: "Marketplace sellers in Türkiye", art: <MobilerizUsersArt /> },
        { label: "Goal", value: "One overview, source always visible", art: <MobilerizGoalArt /> },
        { label: "Constraint", value: "Different statuses per marketplace", art: <MobilerizConstraintArt /> },
      ],
    },
    problem: {
      title: "Bring stores together and keep their context.",
      description: "Merged totals are easy to read but hide where an order came from, and the source decides what to do next.",
    },
    exploration: {
      title: "Where to merge, where to keep apart.",
      tradeoffs: [
        {
          id: "store-model",
          question: "How should several stores appear?",
          options: [
            { title: "A tab per marketplace", status: "Rejected", description: "Mirrors the existing panels, so sellers keep switching to compare." },
            { title: "Fully merged data", status: "Rejected", description: "Clean totals, but an order without its marketplace can’t be acted on." },
            { title: "Merged, with source on every item", status: "Chosen", description: "Totals combine stores; filters and badges keep the marketplace visible where it changes the action." },
          ],
        },
        {
          id: "dashboard-focus",
          question: "What should the dashboard lead with?",
          options: [
            { title: "Revenue charts", status: "Rejected", description: "Shows how the business is doing, not what needs attention today." },
            { title: "A task list", status: "Rejected", description: "Actionable, but loses the bigger picture sellers check every morning." },
            { title: "Totals linked to order status", status: "Chosen", description: "Sales totals above a breakdown of pending, delayed and other orders." },
          ],
        },
        {
          id: "order-detail",
          question: "What comes first in an order?",
          options: [
            { title: "Products first", status: "Rejected", description: "Reads like a receipt and pushes the shipping state below the fold." },
            { title: "Shipment status first", status: "Chosen", description: "An order is opened to move it forward, so the next action leads." },
          ],
        },
      ],
    },
    system: {
      title: "States that keep a merged view honest.",
      cases: [
        { title: "Scope of a total", description: "Active filters always visible." },
        { title: "Delayed shipments", description: "Their own count, not hidden in pending." },
        { title: "One product, several stores", description: "A badge for each marketplace." },
        { title: "Status vocabularies", description: "Mapped to one shared set." },
      ],
    },
    validation: {
      title: "Pre-launch: what success looks like.",
      description: "There is no usage data yet.",
      signals: [
        { title: "Daily dashboard check-ins" },
        { title: "Time from order to shipment" },
        { title: "Share of delayed orders" },
      ],
    },
    reflection: {
      title: "What I would do differently.",
      items: [
        { title: "Observe sellers at the packing table", description: "Real routines show which numbers matter first." },
        { title: "Prototype with real catalogs", description: "Long names and many badges stress the cards." },
      ],
    },
  },
  decisions: [
    {
      id: "dashboard",
      title: "Connect sales totals to work in progress.",
      description: "Marketplace and date filters scope every total. The order breakdown shows what needs attention.",
      media: [assets.dashboard, assets.dashboardToday, assets.orderStatus],
    },
    {
      id: "marketplace-context",
      title: "Keep the marketplace visible from stock to shipment.",
      description: "Badges on every product and order line. The shipment status leads the order.",
      media: [assets.products, assets.orderDetails],
    },
  ],
  website: { href: "https://mobileriz.com/en/", label: "Mobileriz official website" },
  next: { href: "/work/care-courses", name: "CareCourses" },
};

export default function MobilerizCaseStudy() {
  return <PortfolioCaseStudy study={study} />;
}
