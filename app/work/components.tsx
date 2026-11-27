import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CaseImageInspector } from "./image-inspector";

export type CaseImage = { src: string; alt: string; width: number; height: number };

type CaseMediaSource = CaseImage | {
  video: string;
  webm?: string;
  poster: CaseImage;
  label: string;
  captions?: { src: string; srcLang: string; label: string };
};

type Annotation = { title: string; text: string; x: number; y: number };

const fullSize = "(max-width: 1200px) 100vw, 1120px";

export function CaseMedia({
  media,
  caption,
  annotations,
  className,
  priority = false,
  sizes = fullSize,
  inspect,
}: {
  media: CaseMediaSource;
  caption?: ReactNode;
  annotations?: readonly Annotation[];
  className?: string;
  priority?: boolean;
  sizes?: string;
  inspect?: string;
}) {
  return (
    <figure className={className ? `case-media ${className}` : "case-media"}>
      <div className="case-media-art case-media-frame">
        {"video" in media ? (
          <video
            aria-label={media.label}
            controls
            playsInline
            preload="none"
            poster={media.poster.src}
            width={media.poster.width}
            height={media.poster.height}
          >
            {media.webm && <source src={media.webm} type="video/webm" />}
            <source src={media.video} type="video/mp4" />
            {media.captions && <track kind="captions" {...media.captions} />}
            <a href={media.video}>Download the demonstration</a>
          </video>
        ) : (
          <Image {...media} sizes={sizes} preload={priority} />
        )}
        {annotations?.map(({ title, x, y }, index) => (
          <span
            aria-hidden="true"
            className="case-pin"
            key={title}
            style={{ insetInlineStart: `${x}%`, insetBlockStart: `${y}%` } as CSSProperties}
          >
            {index + 1}
          </span>
        ))}
      </div>
      {(caption || annotations?.length || inspect) ? (
        <figcaption>
          {annotations && (
            <ol className="case-annotations">
              {annotations.map(({ title, text }) => (
                <li key={title}><strong>{title}</strong> {text}</li>
              ))}
            </ol>
          )}
          {caption}
          {inspect && !("video" in media) && <CaseImageInspector image={media} title={inspect} />}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function CaseHero({
  name,
  summary,
  metadata,
  image,
  productName,
  description,
  visual,
}: {
  name: string;
  summary: string;
  metadata: readonly { label: string; value: string }[];
  image: CaseImage;
  productName?: string;
  description?: string;
  visual?: ReactNode;
}) {
  return (
    <section className="case-hero" aria-labelledby="case-title">
      <div className="case-hero-copy">
        <p className="case-kicker" data-enter>Selected work / Commercial project</p>
        <h1 id="case-title" data-enter>{name}</h1>
        {productName && <p className="case-product-name" data-enter>{productName}</p>}
        <p className="case-hero-summary" data-enter>{summary}</p>
        {description && <p className="case-hero-description" data-enter>{description}</p>}
      </div>
      <dl className="case-metadata" data-enter>
        {metadata.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="case-hero-image" data-enter>
        {visual ?? <CaseMedia media={image} priority />}
      </div>
    </section>
  );
}

export function CaseSection({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section className="case-section" id={id} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="section-title case-kicker">{label}</h2>
      {children}
    </section>
  );
}

export function CaseEditorial({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="case-editorial">
      <p className="case-statement">{title}</p>
      <div className="case-copy">{children}</div>
    </div>
  );
}

export function CaseStats({ items }: {
  items: readonly { value: string; label: string; source: string }[];
}) {
  return (
    <dl className="case-stats">
      {items.map(({ value, label, source }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className="case-stat-value">{value}</dd>
          <dd className="case-note">{source}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CaseDiagram({ title, items, sequence = false }: {
  title: string;
  items: readonly { label: string; description: string; href?: string }[];
  sequence?: boolean;
}) {
  return (
    <div className="case-diagram">
      <h3>{title}</h3>
      <ol className={sequence ? "case-nodes case-sequence" : "case-nodes"} role="list">
        {items.map(({ label, description, href }) => (
          <li key={label}>
            {href ? <a className="text-link" href={href}>{label}</a> : <strong>{label}</strong>}
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CaseGallery({ items, label }: {
  items: readonly { title: string; description: string; media: CaseMediaSource }[];
  label: string;
}) {
  return (
    <ul className="case-gallery" aria-label={label} role="list">
      {items.map(({ title, description, media }) => (
        <li key={title}>
          <CaseMedia media={media} sizes="(max-width: 680px) 100vw, 360px" />
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ul>
  );
}

export function CaseNavigation({ next }: {
  next: { href: string; name: string; label?: string };
}) {
  return (
    <nav className="case-navigation" aria-label="Project navigation">
      <Link className="text-link case-back" href="/#selected-work">Back to selected work</Link>
      <Link className="text-link case-next" href={next.href}>
        <span>{next.label ?? "Next project"}</span>
        {next.name}
      </Link>
    </nav>
  );
}
