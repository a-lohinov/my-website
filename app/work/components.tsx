import { ProjectCover } from "../project-cover";
import type { ProjectPath } from "../portfolio";
import Link from "next/link";
import { CaseGallery } from "./gallery";
import type { ReactNode } from "react";
import type { PortfolioImage } from "../portfolio-image";
import { SiteFooter, SiteHeader } from "../site-shell";
import type { CaseVideoSource } from "./case-video";
import "./case-study.css";

export type CaseImage = PortfolioImage;
type CaseMediaSource = CaseImage | CaseVideoSource;
type CaseStat = { value: string; label: string; source: string; href: string };

type CaseDiagram = {
  introduction?: string;
  illustration: CaseImage | readonly CaseImage[];
  labels: readonly string[];
};

type CaseDecision = {
  id: string;
  title: string;
  description: string;
  media: CaseMediaSource | readonly CaseImage[];
  caption?: string;
};

/** Colours for the mini prototypes in Product context, taken from each product’s UI. */
export type CaseContextTheme = { "--ctx-accent": string }
  & Partial<Record<"--ctx-surface" | "--ctx-ink" | "--ctx-on-accent" | "--ctx-screen" | "--ctx-card", string>>;

type CaseFact = { label: string; value: string; art?: ReactNode };
type CaseNote = { title: string; description?: string };

type CaseOption = {
  title: string;
  status: "Chosen" | "Explored" | "Rejected";
  description: string;
};

type CaseTradeoff = {
  id: string;
  question: string;
  options: readonly CaseOption[];
};

/** The eight-part case structure: summary → context → problem → exploration → decisions → system → validation → reflection. */
export type CaseNarrative = {
  executive: { problem: string; role: string; result: string };
  context: { title: string; description?: string; facts: readonly CaseFact[]; theme?: CaseContextTheme };
  problem: { title: string; description: string; media?: CaseMediaSource; caption?: string };
  exploration: { title: string; description?: string; tradeoffs: readonly CaseTradeoff[] };
  system: { title: string; description?: string; cases: readonly CaseNote[]; media?: readonly CaseImage[]; caption?: string };
  validation: { title: string; description: string; signals: readonly CaseNote[] };
  reflection: { title: string; items: readonly CaseNote[] };
};

export type CaseStudy = {
  name: string;
  productName: string;
  path: ProjectPath;
  overview: string;
  services: readonly string[];
  summary: string;
  description: string;
  metadata: readonly { label: string; value: string }[];
  hero: CaseImage;
  heroOverlay?: CaseImage;
  heroScreens?: readonly CaseImage[];
  stats?: { id: string; label: string; items: readonly CaseStat[]; note: string };
  narrative: CaseNarrative;
  architecture?: CaseDiagram;
  decisions: readonly CaseDecision[];
  website?: { href: string; label: string };
  next: { href: ProjectPath; name: string };
};

function CaseOverview({ study }: { study: CaseStudy }) {
  const platform = study.metadata.find(item => item.label === "Platform")?.value;

  return (
    <section className="case-overview" aria-label="Project overview">
      <dl>
        <div><dt>Client</dt><dd>{study.productName}</dd></div>
        <div><dt>Platform</dt><dd>{platform}</dd></div>
        <div><dt>Services</dt>{study.services.map(service => <dd key={service}>{service}</dd>)}</div>
        <div><dt>Credits</dt><dd><a target="_blank" rel="noopener noreferrer" className="text-link" href="https://www.konexta.agency/">Konexta Agency</a></dd></div>
      </dl>
      <div>
        <p>{study.overview}</p>
        {study.website && (
          <a className="case-visit" href={study.website.href} target="_blank" rel="noopener noreferrer">
            See project
          </a>
        )}
      </div>
    </section>
  );
}

export function PortfolioCaseStudy({ study }: { study: CaseStudy }) {
  const { next } = study;
  return (
    <>
      <SiteHeader caseStudy />
      <main className="case-study">
        <header className="case-hero">
          <ProjectCover path={study.path} preload />
          <h1>{study.productName}</h1>
        </header>
        <CaseOverview study={study} />
        <CaseGallery study={study} />
        <Link className="case-next" href={next.href} aria-label={`Next project, ${next.name}`}>
          <span>Next project</span>
          <div className="case-preview"><ProjectCover path={next.href} /></div>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
