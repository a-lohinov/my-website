import type { CSSProperties } from "react";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function MiniCheck() {
  return <svg viewBox="0 0 16 16" {...stroke} strokeWidth={2.2}><path d="m3.5 8.5 3 3 6-7" /></svg>;
}

export function MiniLock() {
  return <svg viewBox="0 0 16 16" {...stroke}><rect x="3" y="7" width="10" height="7" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" /></svg>;
}

export function MiniGear() {
  return <svg viewBox="0 0 16 16" {...stroke}><circle cx="8" cy="8" r="2.2" /><path d="M8 1.8v1.7M8 12.5v1.7M1.8 8h1.7M12.5 8h1.7M3.6 3.6l1.2 1.2M11.2 11.2l1.2 1.2M3.6 12.4l1.2-1.2M11.2 4.8l1.2-1.2" /></svg>;
}

export function MiniGrid() {
  return <svg viewBox="0 0 16 16" {...stroke}><rect x="2" y="2.5" width="12" height="11" rx="1.5" /><path d="M2 6.5h12M6 6.5v7M10 6.5v7" /></svg>;
}

export function MiniBuilding() {
  return <svg viewBox="0 0 16 16" {...stroke}><path d="M3 14V3.5h7V14M10 7h3v7M2 14h12M5.5 6h2M5.5 8.5h2M5.5 11h2" /></svg>;
}

/** Inline CSS custom properties for the mini prototypes. */
export function vars(values: Record<string, string>) {
  return values as CSSProperties;
}
