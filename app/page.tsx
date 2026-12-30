"use client";

import { useEffect, useState } from "react";

const projects = [
  { className: "project-tax", number: "01" },
  { className: "project-reporting", number: "02" },
  { className: "project-fintech", number: "03" },
  { className: "project-lab", number: "04" },
];

const linkedinUrl = "https://www.linkedin.com/in/sachikulkarni/";

export default function Home() {
  const [typingWord, setTypingWord] = useState("designing");
  const [isWorkView, setIsWorkView] = useState(false);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".editorial-hero");
    const work = document.querySelector<HTMLElement>("#work");
    const cursor = document.querySelector<HTMLElement>(".cursor-dot");
    if (!hero || !work) return;

    const updateProgress = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)));
      hero.style.setProperty("--hero-progress", progress.toFixed(3));
      const nextIsWorkView = window.scrollY >= work.offsetTop - window.innerHeight * 0.5;
      setIsWorkView((current) => current === nextIsWorkView ? current : nextIsWorkView);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    const moveCursor = (event: MouseEvent) => {
      if (!cursor) return;
      cursor.style.setProperty("--cursor-x", `${event.clientX}px`);
      cursor.style.setProperty("--cursor-y", `${event.clientY}px`);
      const target = event.target;
      cursor.classList.toggle("is-link", target instanceof Element && Boolean(target.closest("a, button, [role='button']")));
      cursor.classList.add("is-visible");
    };
    window.addEventListener("mousemove", moveCursor, { passive: true });
    let isSnappingToWork = false;
    let snapTimer: ReturnType<typeof setTimeout>;
    const snapBetweenHeroAndWork = (event: WheelEvent) => {
      const atHero = window.scrollY <= 72;
      const atWorkStart = window.scrollY >= work.offsetTop - 240 && window.scrollY <= work.offsetTop + 240;
      const scrollingDownToWork = event.deltaY > 0 && atHero;
      const scrollingUpToHero = event.deltaY < 0 && atWorkStart;
      if ((!scrollingDownToWork && !scrollingUpToHero) || (isSnappingToWork && !scrollingUpToHero)) return;
      event.preventDefault();
      isSnappingToWork = true;
      window.scrollTo({ top: scrollingDownToWork ? work.offsetTop : 0, behavior: "smooth" });
      snapTimer = setTimeout(() => {
        isSnappingToWork = false;
      }, 650);
    };
    window.addEventListener("wheel", snapBetweenHeroAndWork, { passive: false });
    let touchStartY = 0;
    const rememberTouchStart = (event: TouchEvent) => {
      touchStartY = event.changedTouches[0]?.clientY ?? 0;
    };
    const snapTouchBetweenHeroAndWork = (event: TouchEvent) => {
      const touchEndY = event.changedTouches[0]?.clientY ?? touchStartY;
      const deltaY = touchStartY - touchEndY;
      if (Math.abs(deltaY) < 32 || isSnappingToWork) return;
      const atHero = window.scrollY <= 72;
      const atWorkStart = window.scrollY >= work.offsetTop - 240 && window.scrollY <= work.offsetTop + 240;
      if ((deltaY > 0 && atHero) || (deltaY < 0 && atWorkStart)) {
        isSnappingToWork = true;
        window.scrollTo({ top: deltaY > 0 ? work.offsetTop : 0, behavior: "smooth" });
        snapTimer = setTimeout(() => {
          isSnappingToWork = false;
        }, 700);
      }
    };
    window.addEventListener("touchstart", rememberTouchStart, { passive: true });
    window.addEventListener("touchend", snapTouchBetweenHeroAndWork, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("wheel", snapBetweenHeroAndWork);
      window.removeEventListener("touchstart", rememberTouchStart);
      window.removeEventListener("touchend", snapTouchBetweenHeroAndWork);
      clearTimeout(snapTimer);
    };
  }, []);

  useEffect(() => {
    const words = ["designing", "building", "innovating"];
    let wordIndex = 0;
    let characterIndex = words[0].length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[wordIndex];

      if (!deleting && characterIndex < word.length) {
        characterIndex += 1;
      } else if (!deleting && characterIndex === word.length) {
        deleting = true;
        timer = setTimeout(tick, 1500);
        return;
      } else if (deleting && characterIndex > 0) {
        characterIndex -= 1;
      } else {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }

      setTypingWord(word.slice(0, characterIndex));
      timer = setTimeout(tick, deleting ? 62 : 105);
    };

    timer = setTimeout(tick, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="portfolio-shell" id="top">
      <header className={`site-header${isWorkView ? " is-work" : ""}`}>
        <a href="#top" className="site-mark">SK<span>.</span></a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="/about">About</a>
          <a href={linkedinUrl} target="_blank" rel="noreferrer">Contact<span className="external-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M2 22 22 2M12 2h10v10" /></svg></span></a>
        </nav>
      </header>

      <div className="cursor-dot" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M12 1.8 14.85 8.1 21.7 8.75 16.55 13.35 17.95 20.1 12 16.55 6.05 20.1 7.45 13.35 2.3 8.75 9.15 8.1Z" /></svg></div>

      <section className="editorial-hero" aria-labelledby="hero-title">
        <div className="hero-center">
          <h1 id="hero-title">hi i&apos;m Sachi<br />currently <span className="typing-word">{typingWord}</span><br className="mobile-break" /> @ Gusto</h1>
          <p className="hero-description">passionate about turning ambiguity and complexity into simple<br className="desktop-break" /> product experiences</p>
          <a href="#work" className="hero-arrow" aria-label="Scroll to selected work"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v17M5 13l7 7 7-7" /></svg></a>
        </div>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.className}`} key={project.number}>
              <div className="project-topline"><span>{project.number}</span><span>↗</span></div>
              <div className="project-art" aria-hidden="true"><span /></div>
              <div className="project-copy"><h2>Coming soon</h2><p>Selected work</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-title">
        <p className="section-label">A little more</p>
        <div className="about-grid">
          <h2 id="about-title">Good design gives people room to think.</h2>
          <p>I&apos;m a product designer who likes hard problems, generous systems, and the moment a confusing workflow finally clicks. I work across strategy, interaction, prototyping, and the details that make a product feel finished.</p>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <span>Let&apos;s make something clear.</span>
        <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <span>© {new Date().getFullYear()} Sachi Kulkarni</span>
      </footer>
    </main>
  );
}
