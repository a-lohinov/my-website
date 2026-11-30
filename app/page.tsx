import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CopyEmail } from "./copy-email";
import { Greeting } from "./greeting";
import { ArrowIcon, GitHubIcon, LinkedInIcon, XIcon } from "./icons";
import { about, email, experience, intro, projects, socialLinks } from "./portfolio";
import { imageAspect, PortfolioArtwork } from "./portfolio-image";
import { SiteFooter, SiteHeader } from "./site-shell";

const socialIcons = { LinkedIn: LinkedInIcon, GitHub: GitHubIcon, X: XIcon };
const halfWidthImage = "(max-width: 680px) calc(100vw - 48px), (max-width: 1200px) calc(50vw - 52px), 548px";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="site-content">
        <section className="intro" aria-labelledby="intro-title">
          <Greeting />
          <p>{intro}</p>
          <div className="intro-actions">
            <CopyEmail email={email} showAddress />
            {socialLinks.map(({ name, href }) => {
              const Icon = socialIcons[name];
              return <a className="control icon-control" key={name} href={href} aria-label={name}><Icon /></a>;
            })}
          </div>
        </section>

        <section className="home-section" id="selected-work" aria-labelledby="work-title" tabIndex={-1}>
          <div className="work-heading">
            <h2 className="section-marker" id="work-title">Selected work</h2>
            <span className="project-count">{String(projects.length).padStart(2, "0")} projects</span>
          </div>
          <div className="projects">
            {projects.map(({ name, href, image, coverScreens, scope, summary, categories }) => (
              <article className="project" key={name}>
                <Link className="project-link" href={href} aria-label={`Read the ${name} case study`}>
                  <div className="project-cover">
                    {image && <PortfolioArtwork image={image} decorative />}
                    {coverScreens && (
                      <div className="project-cover-screens">
                        {coverScreens.map((screen) => (
                          <span key={screen.src} style={{ "--screen-ratio": imageAspect(screen) } as CSSProperties}>
                            <PortfolioArtwork image={screen} decorative />
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="project-copy">
                    <div className="project-heading"><h3>{name}</h3><ArrowIcon /></div>
                    <p className="project-scope">{scope}</p>
                    <p>{summary}</p>
                  </div>
                </Link>
                <ul className="project-categories" aria-label="Project disciplines" role="list">
                  {categories.map((category) => <li key={category}>{category}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section" id="about" aria-labelledby="about-title" tabIndex={-1}>
          <h2 className="section-marker" id="about-title">About</h2>
          <div className="about-layout">
            <Image
              className="about-image"
              src="/images/reference/about.jpg"
              width={1080}
              height={811}
              alt="A brick-built designer at a desk surrounded by plants"
              sizes={halfWidthImage}
              unoptimized
            />
            <div className="about-copy">
              {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section className="home-section" aria-labelledby="experience-title">
          <h2 className="section-marker" id="experience-title">Experience</h2>
          <ul className="experience-list" role="list">
            {experience.map(({ name, mark, role, dates }) => (
              <li className="experience-row" key={name}>
                <div className="company-name"><Image src={mark} width={36} height={36} alt="" unoptimized />{name}</div>
                <div className="experience-details"><span>{role}</span><span>{dates}</span></div>
              </li>
            ))}
          </ul>
        </section>

        <section className="home-section contact" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <h2 id="contact-title">Have a product in mind? Let's talk.</h2>
          <div className="contact-row">
            <a className="text-link contact-email" href={`mailto:${email}`}>{email}</a>
            <CopyEmail email={email} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
