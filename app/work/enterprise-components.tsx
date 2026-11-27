import type { ReactNode } from "react";
import { CaseMedia, type CaseImage } from "./components";

type WorkflowStep = { label: string; description: string; image: CaseImage };
type ArchitectureLane = {
  name: string;
  delivery: string;
  configuration: string;
  runtime: string;
};

export function EnterpriseArchitecture({ source, lanes }: {
  source: string;
  lanes: readonly ArchitectureLane[];
}) {
  return (
    <figure className="enterprise-architecture" aria-label="Product architecture">
      <p className="enterprise-architecture-source">{source}</p>
      <ul className="enterprise-lanes" role="list">
        {lanes.map(({ name, delivery, configuration, runtime }) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{delivery}</p>
            <dl>
              <div><dt>Configure</dt><dd>{configuration}</dd></div>
              <div><dt>Work with data</dt><dd>{runtime}</dd></div>
            </dl>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function CaseWorkflow({ steps }: { steps: readonly WorkflowStep[] }) {
  return (
    <ol className="enterprise-workflow" aria-label="Salesforce record update workflow" role="list">
      {steps.map(({ label, description, image }, index) => (
        <li key={label}>
          <p className="enterprise-step"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{label}</p>
          <CaseMedia
            media={image}
            inspect={label.toLowerCase()}
            sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 900px) 48vw, 220px"
          />
          <p>{description}</p>
        </li>
      ))}
    </ol>
  );
}

export function EnterpriseFeature({ id, title, summary, children, layout = "wide" }: {
  id: string;
  title: string;
  summary: ReactNode;
  children: ReactNode;
  layout?: "wide" | "split" | "reverse";
}) {
  return (
    <article className={`enterprise-feature enterprise-feature-${layout}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="enterprise-feature-copy">
        <h3 id={`${id}-title`}>{title}</h3>
        <div className="case-copy">{summary}</div>
      </div>
      <div className="enterprise-feature-media">{children}</div>
    </article>
  );
}
