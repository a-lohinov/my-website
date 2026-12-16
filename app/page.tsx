import { ProjectCover } from "./project-cover";
import { Hero } from "./hero";
import Image from "next/image";
import Link from "next/link";
import { projects, services } from "./portfolio";
import { SiteFooter, SiteHeader } from "./site-shell";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="portfolio" id="home">
        <Hero />

        <section className="works" id="selected-work" aria-label="Works">
          {projects.map(({ slug, name }) => (
            <Link key={slug} aria-label={name} href={`/work/${slug}`}>
              <ProjectCover path={`/work/${slug}`} />
              <span className="project-name">{name}</span>
            </Link>
          ))}
        </section>

        <div className="profile" id="about">
          <div className="bio">
            <section>
              <h2>About me</h2>
              <p>I’m Oleksandr, a product designer based in Ukraine. I’ve spent the past three years designing software for people who work with data, from sales teams managing Salesforce records to sellers tracking orders across three marketplaces.</p>
              <p>At Konexta, I worked on more than 15 projects and mentored three designers. I use Figma and code to test ideas with engineers, from how a filter works on a phone to how a sales team saves a custom view.</p>
            </section>
            <section>
              <h2>Services</h2>
              <ul>{services.map(service => <li key={service}>{service}</li>)}</ul>
            </section>
            <section>
              <h2>Experience</h2>
              <div className="experience">
                <p>2025 - 2026: Product Designer <a target="_blank" rel="noopener noreferrer" className="text-link" href="https://www.konexta.agency/">@Konexta Agency</a></p>
                <p>2024 - 2025: UI/UX Designer <a target="_blank" rel="noopener noreferrer" className="text-link" href="https://optihint.com/">@OptiHint</a></p>
              </div>
            </section>
          </div>
          <div className="id-card">
            <Image
              src="/images/portfolio/designer-id.png"
              alt="Oleksandr Lohinov, Product Designer — SaaS and design systems"
              width={1586}
              height={992}
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
