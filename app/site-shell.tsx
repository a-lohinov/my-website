import Image from "next/image";
import Link from "next/link";
import { FooterShader } from "./footer-shader";
import { KyivTime } from "./kyiv-time";
import { email, socialLinks } from "./portfolio";

export function SiteHeader({ caseStudy = false }: { caseStudy?: boolean }) {
  const home = caseStudy ? "/" : "";

  return (
    <header className="site-header">
      <Link href="/" aria-label="Alex Lohinov home">
        <Image src="/images/logo.svg" width={24} height={24} alt="" />
      </Link>
      <nav className="header-links" aria-label="Page navigation">
        <Link className="text-link" href={`${home}#selected-work`}>Work</Link>
        <Link className="text-link" href={`${home}#about`}>About</Link>
        <Link className="text-link header-contact" href={`${home}#contact`}>Contact</Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-content footer-details">
        <div className="footer-identity">
          <p>Alex Lohinov</p>
          <p>Product designer, design engineer</p>
        </div>
        <div className="footer-group">
          <h2>Contacts</h2>
          <a className="text-link" href={`mailto:${email}`}>{email}</a>
        </div>
        <KyivTime />
        <div className="footer-group">
          <h2>Social</h2>
          <ul role="list">
            {socialLinks.map(({ name, href }) => <li key={name}><a className="text-link" href={href}>{name}</a></li>)}
          </ul>
        </div>
      </div>
      <FooterShader />
    </footer>
  );
}
