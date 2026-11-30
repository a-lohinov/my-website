import type { Metadata } from "next";
import { PortfolioCaseStudy, type CaseStudy } from "../components";
import { assets, coverScreens } from "./assets";

const description = "A product design case study on Mobileriz, a mobile workspace for sellers across Turkey's marketplaces.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lohinov.com"),
  title: "Mobileriz product design case study | Alex Lohinov",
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
  description: "Mobileriz brings orders, inventory and sales from Trendyol, Hepsiburada and Çiçeksepeti together so sellers can check their stores and handle daily tasks from a phone.",
  metadata: [
    { label: "Audience", value: "Marketplace sellers in Türkiye" },
    { label: "Platform", value: "iOS and Android" },
  ],
  hero: assets.packingTable,
  heroScreens: coverScreens,
  challenge: {
    title: "Bring stores together and keep their context.",
    description: "A seller needs an overview of the business and enough detail to act on a specific order or listing. The interface gives totals a shared home and keeps the marketplace visible wherever it changes what the seller needs to do.",
  },
  decisions: [
    {
      id: "dashboard",
      title: "Connect sales totals to work in progress.",
      description: "Marketplace and date filters keep the scope of each total visible. Sellers can compare today with the last seven days, then check the order breakdown for pending shipments, delays and other statuses.",
      media: [assets.dashboard, assets.dashboardToday, assets.orderStatus],
      caption: "Seven-day sales, today’s sales and the order status breakdown.",
    },
    {
      id: "inventory",
      title: "Keep the marketplace visible from stock to shipment.",
      description: "Catalog cards group stock, product identifiers and marketplace badges. In the order view, the shipment status appears first, and each line keeps its marketplace, quantity and unit price visible alongside the product.",
      media: [assets.products, assets.orderDetails],
      caption: "Marketplace badges in the catalog and an itemized order awaiting shipment.",
    },
  ],
  outcome: {
    label: "Product status",
    title: "Public previews ahead of the store listings.",
    description: "Mobileriz describes its iOS and Android store listings as coming soon. The case uses the individual screens published on the product site.",
  },
  website: { href: "https://mobileriz.com/en/", label: "Mobileriz official website" },
  next: { href: "/work/care-courses", name: "CareCourses" },
};

export default function MobilerizCaseStudy() {
  return <PortfolioCaseStudy study={study} />;
}
