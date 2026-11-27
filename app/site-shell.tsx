import Image from "next/image";
import Link from "next/link";
import { FooterShader } from "./footer-shader";
import { email, socialLinks } from "./portfolio";
import { VilniusClock } from "./vilnius-clock";

export function SiteHeader({ caseStudy = false }: { caseStudy?: boolean }) {
  const logo = <Image src="/images/logo.svg" width={24} height={24} alt="" />;

  return (
    <header className="site-header" data-enter>
      {caseStudy ? <Link href="/" aria-label="Alex Lohinov home">{logo}</Link> : logo}
      <nav className={caseStudy ? "case-header-links" : undefined} aria-label="Page navigation">
        {caseStudy && <Link className="text-link header-link" href="/#selected-work">Selected work</Link>}
        <a className="text-link header-link" href={caseStudy ? "/#contact" : "#contact"}>Contact</a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-details">
        <div className="footer-identity">
          <p>Alex Lohinov</p>
          <p className="secondary">Product designer, design engineer</p>
        </div>
        <div className="footer-information">
          <div className="footer-group">
            <h2 className="secondary">Contacts</h2>
            <p>{email}</p>
          </div>
          <div className="footer-group">
            <h2 className="secondary">Time zone</h2>
            <VilniusClock />
          </div>
        </div>
        <div className="footer-group">
          <h2 className="secondary">Social</h2>
          <ul className="footer-links" role="list">
            {socialLinks.map(({ name, href }) => (
              <li key={name}><a className="text-link" href={href}>{name}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <FooterShader />
    </footer>
  );
}
