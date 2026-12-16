"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FooterShader } from "./footer-shader";
import { GitHubIcon, LinkedInIcon, XIcon } from "./icons";
import { email } from "./portfolio";

export function SiteHeader({ caseStudy = false }: { caseStudy?: boolean }) {
  const home = caseStudy ? "/" : "";
  const initial = caseStudy ? "selected-work" : "home";
  const [active, setActive] = useState(initial);

  useEffect(() => {
    const sections = ["selected-work", "about", "contact"].map(id => document.getElementById(id));

    function update() {
      const threshold = window.innerHeight * 0.4;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.findLast(section => section && section.getBoundingClientRect().top <= threshold);
      setActive(atEnd || current?.id === "contact" ? "" : current?.id ?? initial);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [initial]);

  const current = (id: string) => active === id ? "location" : undefined;

  return (
    <header className="site-header">
      <nav aria-label="Page navigation">
        <div>
          <Link aria-current={current("home")} href={`${home}#home`}>Home</Link>
          <Link aria-current={current("selected-work")} href={`${home}#selected-work`}>Works</Link>
          <Link aria-current={current("about")} href={`${home}#about`}>About</Link>
        </div>
        <div><a target="_blank" rel="noopener noreferrer" href={`mailto:${email}`}>Contact</a></div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="contact">
        <h2>Have a project in mind?</h2>
        <div className="contact-actions">
          <a target="_blank" rel="noopener noreferrer" href={`mailto:${email}`}>Contact me</a>
          <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/alex-lohinov/" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a target="_blank" rel="noopener noreferrer" href="https://github.com/a-lohinov" aria-label="GitHub"><GitHubIcon /></a>
          <a target="_blank" rel="noopener noreferrer" href="https://x.com/reixxiie" aria-label="X"><XIcon /></a>
        </div>
      </div>
      <div className="footer-details">
        <span>©2026</span>
        <a target="_blank" rel="noopener noreferrer" href={`mailto:${email}`}>{email}</a>
        <span>50.4501° N, 30.5234° E</span>
      </div>
      <FooterShader />
    </footer>
  );
}
