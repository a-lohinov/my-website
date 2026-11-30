import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowIcon } from "../icons";
import { imageAspect, PortfolioArtwork, type PortfolioImage } from "../portfolio-image";
import { SiteFooter, SiteHeader } from "../site-shell";
import { CaseImageLightbox } from "./case-image-lightbox";
import { CaseVideo, type CaseVideoSource } from "./case-video";
import "./case-study.css";

export type CaseImage = PortfolioImage;
type CaseMediaSource = CaseImage | CaseVideoSource;
type CaseStat = { value: string; label: string; source: string; href: string };

type CaseDiagram = {
  introduction: string;
  illustration: CaseImage | readonly CaseImage[];
  labels: readonly string[];
};

type CaseDecision = {
  id: string;
  title: string;
  description: string;
  media: CaseMediaSource | readonly CaseImage[];
  caption: string;
};

export type CaseStudy = {
  name: string;
  productName: string;
  summary: string;
  description: string;
  metadata: readonly { label: string; value: string }[];
  hero?: CaseImage;
  heroOverlay?: CaseImage;
  heroScreens?: readonly CaseImage[];
  stats?: { id: string; label: string; items: readonly CaseStat[]; note: string };
  challenge: { title: string; description: string; image?: CaseImage; caption?: string };
  architecture?: CaseDiagram;
  workflow?: CaseDiagram;
  decisions: readonly CaseDecision[];
  outcome: { label?: string; title: string; description: string };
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
          {study.hero && (
            <Image
              src={study.hero.src}
              width={study.hero.width}
              height={study.hero.height}
              className="case-hero-backdrop"
              alt=""
              preload
              unoptimized
            />
          )}
          <CaseScreens images={study.heroScreens} priority />
        </div>
      ) : study.hero && (
        <div className={study.heroOverlay ? "case-hero-art case-hero-with-overlay" : "case-hero-art"}>
          <CaseMedia media={study.hero} priority />
          {study.heroOverlay && <CaseMedia media={study.heroOverlay} className="case-hero-overlay" />}
        </div>
      )}
    </section>
  );
}

function CaseSection({ id, label, diagram = false, children }: {
  id: string;
  label: string;
  diagram?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={diagram ? "case-section case-diagram" : "case-section"} id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-marker case-label">{label}</h2>
      {children}
    </section>
  );
}

function CaseEditorial({ title, description }: { title: string; description: string }) {
  return (
    <div className="case-editorial">
      <h3>{title}</h3>
      <p>{description}</p>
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
      <p className="case-section-intro">{diagram.introduction}</p>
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

export function PortfolioCaseStudy({ study }: { study: CaseStudy }) {
  return (
    <>
      <SiteHeader caseStudy />
      <main className="site-content case-study">
        <CaseHero study={study} />
        {study.stats && (
          <CaseSection id={study.stats.id} label={study.stats.label}>
            <CaseStats items={study.stats.items} />
            <p className="case-note">{study.stats.note}</p>
          </CaseSection>
        )}
        <CaseSection id="challenge" label="The challenge">
          <CaseEditorial title={study.challenge.title} description={study.challenge.description} />
          {study.challenge.image && <CaseMedia media={study.challenge.image} caption={study.challenge.caption} />}
        </CaseSection>
        {study.architecture && (
          <CaseSection id="architecture" label="Product architecture" diagram>
            <Diagram diagram={study.architecture} />
          </CaseSection>
        )}
        {study.workflow && (
          <CaseSection id="workflow" label="Core workflow" diagram>
            <Diagram diagram={study.workflow} numbered />
          </CaseSection>
        )}
        <CaseSection id="decisions" label="Design decisions">
          <div className="case-decisions">
            {study.decisions.map(({ id, title, description, media, caption }) => (
              <article className="case-decision" id={id} key={id}>
                <CaseEditorial title={title} description={description} />
                {"src" in media || "video" in media
                  ? <CaseMedia media={media} caption={caption} />
                  : <CaseScreens images={media} caption={caption} />}
              </article>
            ))}
          </div>
        </CaseSection>
        <CaseSection id="outcome" label={study.outcome.label ?? "Outcome"}>
          <CaseEditorial {...study.outcome} />
          {study.website && <p><a className="text-link" href={study.website.href}>{study.website.label}</a></p>}
          <nav className="case-navigation" aria-label="Project navigation">
            <Link className="text-link" href="/#selected-work">Back to selected work</Link>
            <Link className="text-link case-next" href={study.next.href}>
              <span>Next project</span>
              <strong>{study.next.name}<ArrowIcon size={20} /></strong>
            </Link>
          </nav>
        </CaseSection>
      </main>
      <SiteFooter />
    </>
  );
}
