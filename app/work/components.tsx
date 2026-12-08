import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowIcon } from "../icons";
import { imageAspect, PortfolioArtwork, type PortfolioImage } from "../portfolio-image";
import { SiteFooter, SiteHeader } from "../site-shell";
import { CaseImageLightbox } from "./case-image-lightbox";
import { CaseVideo, type CaseVideoSource } from "./case-video";
import "./case-study.css";
import "./context-art.css";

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
  next: { href: string; name: string };
};

function CaseMedia({ media, caption, className = "", priority = false, style }: {
  media: CaseMediaSource;
  caption?: string;
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
}) {
  return (
    <figure className={`case-media ${className}`} style={style}>
      <div className="case-media-frame">
        {"video" in media ? (
          <CaseVideo media={media} />
        ) : (
          <CaseImageLightbox image={media}>
            <PortfolioArtwork image={media} preload={priority} />
          </CaseImageLightbox>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function CaseScreens({ images, caption, priority = false }: {
  images: readonly CaseImage[];
  caption?: string;
  priority?: boolean;
}) {
  return (
    <figure className="case-media">
      <div className="case-screen-group">
        {images.map((image) => (
          <CaseMedia
            key={image.src}
            media={image}
            priority={priority}
            style={{ "--screen-ratio": imageAspect(image) } as CSSProperties}
          />
        ))}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function CaseHero({ study }: { study: CaseStudy }) {
  return (
    <section className="case-hero" aria-labelledby="case-title">
      <p className="section-marker case-label">Selected work / Commercial project</p>
      <div className="case-title-block">
        <h1 id="case-title" className={study.name.length > 6 ? "case-title-long" : undefined}>{study.name}</h1>
        <p>{study.productName}</p>
      </div>
      <div className="case-hero-details">
        <div className="case-hero-copy">
          <p className="case-hero-summary">{study.summary}</p>
          <p className="case-hero-description">{study.description}</p>
        </div>
        <dl className="case-metadata">
          {study.metadata.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
      {study.heroScreens ? (
        <div className="case-hero-art case-hero-with-screens">
          <Image
            src={study.hero.src}
            width={study.hero.width}
            height={study.hero.height}
            className="case-hero-backdrop"
            alt=""
            preload
            unoptimized
          />
          <CaseScreens images={study.heroScreens} priority />
        </div>
      ) : (
        <div className={study.heroOverlay ? "case-hero-art case-hero-with-overlay" : "case-hero-art"}>
          <CaseMedia media={study.hero} priority />
          {study.heroOverlay && <CaseMedia media={study.heroOverlay} className="case-hero-overlay" />}
        </div>
      )}
    </section>
  );
}

function CaseSection({ id, label, index, diagram = false, children }: {
  id: string;
  label: string;
  index?: number;
  diagram?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={diagram ? "case-section case-diagram" : "case-section"} id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-marker case-label">
        {index !== undefined && <span className="case-label-index">{String(index).padStart(2, "0")}</span>}
        {label}
      </h2>
      {children}
    </section>
  );
}

function CaseEditorial({ title, description }: { title: string; description?: string }) {
  return (
    <div className="case-editorial">
      <h3>{title}</h3>
      {description && <p>{description}</p>}
    </div>
  );
}

function CaseStats({ items }: { items: readonly CaseStat[] }) {
  return (
    <dl className="case-stats">
      {items.map(({ value, label, source, href }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className="case-stat-value">{value}</dd>
          <dd className="case-stat-source"><a className="text-link" href={href}>{source}</a></dd>
        </div>
      ))}
    </dl>
  );
}

function DiagramArtwork({ illustration }: { illustration: CaseDiagram["illustration"] }) {
  if ("src" in illustration) {
    return (
      <Image
        className="diagram-art"
        src={illustration.src}
        alt={illustration.alt}
        width={illustration.width}
        height={illustration.height}
        unoptimized
      />
    );
  }
  return (
    <div className="diagram-art diagram-art-gallery">
      {illustration.map((image) => <CaseMedia key={image.src} media={image} />)}
    </div>
  );
}

function Diagram({ diagram, numbered = false }: { diagram: CaseDiagram; numbered?: boolean }) {
  const List = numbered ? "ol" : "ul";

  return (
    <>
      {diagram.introduction && <p className="case-section-intro">{diagram.introduction}</p>}
      <DiagramArtwork illustration={diagram.illustration} />
      <List className={numbered ? "diagram-labels diagram-steps" : "diagram-labels diagram-lanes"} role="list">
        {diagram.labels.map((label, index) => (
          <li key={label}>
            {numbered && <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
            {label}
          </li>
        ))}
      </List>
    </>
  );
}

function ExecutiveSummary({ summary }: { summary: CaseNarrative["executive"] }) {
  const items = [
    ["Problem", summary.problem],
    ["My role", summary.role],
    ["Result", summary.result],
  ] as const;

  return (
    <dl className="case-executive">
      {items.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

function FactList({ facts, theme }: { facts: readonly CaseFact[]; theme?: CaseContextTheme }) {
  return (
    <ul className="case-facts" role="list" data-art={facts.some((fact) => fact.art) || undefined} style={theme as CSSProperties}>
      {facts.map(({ label, value, art }) => (
        <li key={label}>
          {art && <div className="case-fact-art" aria-hidden="true">{art}</div>}
          <span className="case-fact-label">{label}</span>
          <p>{value}</p>
        </li>
      ))}
    </ul>
  );
}

function NoteList({ items, numbered = false }: { items: readonly CaseNote[]; numbered?: boolean }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="case-notes" role="list">
      {items.map(({ title, description }, index) => (
        <li key={title}>
          {numbered && <span className="case-note-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </li>
      ))}
    </List>
  );
}

function Tradeoffs({ tradeoffs }: { tradeoffs: readonly CaseTradeoff[] }) {
  return (
    <div className="case-tradeoffs">
      {tradeoffs.map(({ id, question, options }) => (
        <article className="case-tradeoff" id={id} key={id} aria-labelledby={`${id}-question`}>
          <h3 id={`${id}-question`}>{question}</h3>
          <ul className="case-options" role="list">
            {options.map(({ title, status, description }) => (
              <li key={title} data-status={status.toLowerCase()}>
                <span className="case-option-status">{status}</span>
                <span className="case-option-title">{title}</span>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function DecisionList({ decisions }: { decisions: CaseStudy["decisions"] }) {
  return (
    <div className="case-decisions">
      {decisions.map(({ id, title, description, media, caption }) => (
        <article className="case-decision" id={id} key={id}>
          <CaseEditorial title={title} description={description} />
          {"src" in media || "video" in media
            ? <CaseMedia media={media} caption={caption} />
            : <CaseScreens images={media} caption={caption} />}
        </article>
      ))}
    </div>
  );
}

function CaseNavigation({ next }: { next: CaseStudy["next"] }) {
  return (
    <nav className="case-navigation" aria-label="Project navigation">
      <Link className="text-link" href="/#selected-work">Back to selected work</Link>
      <Link className="text-link case-next" href={next.href}>
        <span>Next project</span>
        <strong>{next.name}<ArrowIcon size={20} /></strong>
      </Link>
    </nav>
  );
}

function NarrativeCaseStudy({ study, narrative }: { study: CaseStudy; narrative: CaseNarrative }) {
  const { executive, context, problem, exploration, system, validation, reflection } = narrative;

  return (
    <>
      <CaseSection id="summary" label="Executive summary" index={1}>
        <ExecutiveSummary summary={executive} />
      </CaseSection>
      <CaseSection id="context" label="Product context" index={2}>
        <CaseEditorial title={context.title} description={context.description} />
        <FactList facts={context.facts} theme={context.theme} />
        {study.architecture && (
          <div className="case-context-diagram">
            <Diagram diagram={study.architecture} />
          </div>
        )}
      </CaseSection>
      <CaseSection id="problem" label="Problem definition" index={3}>
        <CaseEditorial title={problem.title} description={problem.description} />
        {problem.media && <CaseMedia media={problem.media} caption={problem.caption} />}
      </CaseSection>
      <CaseSection id="exploration" label="Exploration & trade-offs" index={4}>
        <CaseEditorial title={exploration.title} description={exploration.description} />
        <Tradeoffs tradeoffs={exploration.tradeoffs} />
      </CaseSection>
      <CaseSection id="decisions" label="Key design decisions" index={5}>
        <DecisionList decisions={study.decisions} />
      </CaseSection>
      <CaseSection id="system" label="System & edge cases" index={6}>
        <CaseEditorial title={system.title} description={system.description} />
        <NoteList items={system.cases} />
        {system.media && <CaseScreens images={system.media} caption={system.caption} />}
      </CaseSection>
      <CaseSection id="validation" label="Validation & outcome" index={7}>
        <CaseEditorial title={validation.title} description={validation.description} />
        {study.stats && (
          <div className="case-validation-stats">
            <h3 className="case-subheading">{study.stats.label}</h3>
            <CaseStats items={study.stats.items} />
            <p className="case-note">{study.stats.note}</p>
          </div>
        )}
        <div className="case-validation-plan">
          <h3 className="case-subheading">How I would measure the design work</h3>
          <NoteList items={validation.signals} />
        </div>
        {study.website && <p><a className="text-link" href={study.website.href}>{study.website.label}</a></p>}
      </CaseSection>
      <CaseSection id="reflection" label="Reflection" index={8}>
        <CaseEditorial title={reflection.title} />
        <NoteList items={reflection.items} numbered />
        <CaseNavigation next={study.next} />
      </CaseSection>
    </>
  );
}

export function PortfolioCaseStudy({ study }: { study: CaseStudy }) {
  return (
    <>
      <SiteHeader caseStudy />
      <main className="site-content case-study">
        <CaseHero study={study} />
        <NarrativeCaseStudy study={study} narrative={study.narrative} />
      </main>
      <SiteFooter />
    </>
  );
}
