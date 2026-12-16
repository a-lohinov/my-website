import Image from "next/image";
import type { ProjectPath } from "./portfolio";
import "./project-cover.css";

export function ProjectCover({ path, preload = false }: { path: ProjectPath; preload?: boolean }) {
  const slug = path.split("/").pop();
  return (
    <div className="case-cover" aria-hidden="true">
      <div className="cover-print" data-project={slug}>
        <Image src={`/images/showcase/${slug}-v2.png`} alt="" fill preload={preload}
          sizes={preload ? "100vw" : "(max-width: 760px) 100vw, 50vw"} />
      </div>
    </div>
  );
}
