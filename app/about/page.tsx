"use client";

import { useEffect } from "react";

const linkedinUrl = "https://www.linkedin.com/in/sachikulkarni/";

export default function AboutPage() {
  useEffect(() => {
    const cursor = document.querySelector<HTMLElement>(".cursor-dot");
    if (!cursor) return;

    const moveCursor = (event: MouseEvent) => {
      cursor.style.setProperty("--cursor-x", `${event.clientX}px`);
      cursor.style.setProperty("--cursor-y", `${event.clientY}px`);
      const target = event.target;
      cursor.classList.toggle("is-link", target instanceof Element && Boolean(target.closest("a, button, [role='button']")));
      cursor.classList.add("is-visible");
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <main className="about-page">
      <header className="site-header about-header">
        <a href="/" className="site-mark">SK<span>.</span></a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="/#work">Work</a>
          <a href="/about" aria-current="page">About</a>
          <a href={linkedinUrl} target="_blank" rel="noreferrer">Contact<span className="external-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M2 22 22 2M12 2h10v10" /></svg></span></a>
        </nav>
      </header>

      <div className="cursor-dot" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M12 1.8 14.85 8.1 21.7 8.75 16.55 13.35 17.95 20.1 12 16.55 6.05 20.1 7.45 13.35 2.3 8.75 9.15 8.1Z" /></svg></div>

      <section className="about-intro about-simple" aria-label="About Sachi">
        <div className="about-simple-grid">
          <div className="about-simple-left">
            <div className="about-simple-heading">
              <h1>Ab<span className="about-o"><span className="about-o-letter">o</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4 14.3 9.7 20.6 12l-6.3 2.3L12 20.6l-2.3-6.3L3.4 12l6.3-2.3L12 3.4Z" /></svg></span>ut me</h1>
            </div>
            <div className="about-simple-copy">
              <p>I&apos;m a senior product designer based in New York City, with experience designing everything from fintech products to tax systems. I specialize in bringing clarity to complex products, with a focus on systems thinking and intuitive experiences.</p>
              <p>What I love most about design is having a hand in shaping what a product becomes. I enjoy the early, messy stages of defining a vision, piecing together complex problems, and working with teams where there&apos;s enough trust to challenge each other&apos;s thinking and have fun along the way.</p>
              <p>Five years at Gusto have taught me that the best solution to a design problem isn&apos;t always a better interface. Sometimes it&apos;s rethinking the underlying logic, questioning a long-standing product decision, or recognizing that what appears to be an isolated problem is actually part of something much bigger.</p>
              <p>As the role of design evolves, I&apos;ve been experimenting with new technologies that allow me to explore ideas faster and build things myself.</p>
            </div>
          </div>
          <div className="about-images" aria-label="Personal photographs">
            <figure className="about-portrait about-person">
              <img src="/images/about-portrait.jpg" alt="Sachi Kulkarni" />
            </figure>
            <figure className="about-portrait about-city">
              <img src="/images/about-city.jpg" alt="New York City at night" />
            </figure>
          </div>
        </div>
      </section>

      <section className="about-experience" aria-label="Experience">
        <p className="about-kicker">Experience</p>
        <div className="experience-list">
          <div><span>2025 — Now</span><span>Senior Product Designer @ Gusto</span></div>
          <div><span>2021 — 2024</span><span>Product Designer @ Gusto</span></div>
          <div><span>2017 — 2021</span><span>B.A. in Computer Science @ UC Berkeley</span></div>
        </div>
      </section>

      <footer className="site-footer about-footer">
        <span>Let&apos;s make something clear.</span>
        <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <span>© {new Date().getFullYear()} Sachi Kulkarni</span>
      </footer>
    </main>
  );
}
