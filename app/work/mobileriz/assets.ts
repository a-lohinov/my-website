import type { CaseImage } from "../components";

export const assets = {
  packingTable: {
    src: "/images/mobileriz/packing-table.webp",
    width: 1600,
    height: 900,
    alt: "",
  },
  dashboard: {
    src: "/images/mobileriz/dashboard.webp",
    width: 880,
    height: 1812,
    device: "iphone",
    alt: "Mobileriz dashboard with marketplace alerts, date filters and seven-day sales metrics",
  },
  dashboardToday: {
    src: "/images/mobileriz/dashboard-today.webp",
    width: 880,
    height: 1812,
    device: "iphone",
    alt: "Mobileriz dashboard filtered to today, showing revenue and order totals",
  },
  orderStatus: {
    src: "/images/mobileriz/dashboard-orders-status.webp",
    width: 880,
    height: 1812,
    device: "iphone",
    alt: "Mobileriz dashboard with counts of pending, delayed and other orders grouped by status",
  },
  products: {
    src: "/images/mobileriz/products.webp",
    width: 880,
    height: 1812,
    device: "iphone",
    alt: "Mobileriz product cards showing stock, barcodes and marketplace badges",
  },
  orderDetails: {
    src: "/images/mobileriz/order-details.webp",
    width: 880,
    height: 1557,
    device: "iphone",
    alt: "Mobileriz order awaiting shipment with its line items, discounts and total",
  },
} satisfies Record<string, CaseImage>;

export const coverScreens = [assets.dashboard, assets.products, assets.orderDetails] as const;
