import Image from "next/image";
import Link from "next/link";
import { CopyEmail } from "./copy-email";
import { Greeting } from "./greeting";
import { GitHubIcon, LinkedInIcon, XIcon } from "./icons";
import { about, email, experience, intro, projects, socialLinks } from "./portfolio";
import { SiteFooter, SiteHeader } from "./site-shell";

const socialIcons = { LinkedIn: LinkedInIcon, GitHub: GitHubIcon, X: XIcon };

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="site-content home-page">
        <section className="intro" aria-labelledby="intro-title">
          <Greeting />
          <p>{intro}</p>
          <div className="intro-actions">
            <CopyEmail email={email} />
            {socialLinks.map(({ name, href }) => {
              const Icon = socialIcons[name];

              return (
                <a className="control icon-control" key={name} href={href} aria-label={name}>
                  <Icon />
                </a>
              );
            })}
          </div>
        </section>

        <section className="section projects" id="selected-work" aria-label="Selected work">
          {projects.map((project) => {
            const preview = (
              <>
                <div className="project-cover">
                  <Image
                    src={project.image}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    alt=""
                    sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 548px"
                  />
                </div>
                <div>
                  <h2>{project.name}</h2>
                  <p className="project-scope">{project.scope}</p>
                  <p className="secondary">{project.summary}</p>
                </div>
              </>
            );

            return (
              <article className="project" id={project.slug} key={project.slug}>
                {"href" in project ? (
                  <Link aria-label={`Read the ${project.name} case study`} className="project-preview project-link" href={project.href}>
                    {preview}
                  </Link>
                ) : (
                  <div className="project-preview">{preview}</div>
                )}
                <ul className="project-categories" role="list" aria-label="Project disciplines">
                  {project.categories.map((category) => <li key={category}>{category}</li>)}
                </ul>
              </article>
            );
          })}
        </section>

        <section className="section" aria-labelledby="about-title">
          <h2 className="section-title" id="about-title">About</h2>
          <div className="about-layout">
            <Image
              className="about-image"
              src="/images/about.webp"
              width={1447}
              height={1087}
              alt="A brick-built designer at a desk surrounded by plants"
              sizes="(max-width: 640px) 100vw, (max-width: 1200px) 45vw, 479px"
            />
            <div className="about-copy">
              <p className="about-lead">{about.lead}</p>
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="experience-title">
          <h2 className="section-title" id="experience-title">Experience</h2>
          <ul className="experience-list" role="list">
            {experience.map(({ name, mark, role, dates }) => (
              <li key={name} className="experience-row">
                <div className="company-name">
                  <Image src={mark} width={36} height={36} alt="" />
                  <span>{name}</span>
                </div>
                <div className="experience-details secondary">
                  <span>{role}</span>
                  <span>{dates}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <h2 className="secondary" id="contact-title">Have a product in mind? Let's talk.</h2>
          <a className="text-link contact-email" href={`mailto:${email}`}>{email}</a>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
