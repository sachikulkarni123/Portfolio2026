const projects = [
  {
    number: "01",
    title: "Northstar",
    type: "Product strategy · 2024",
    description:
      "A calmer planning workspace for teams who need to turn big ideas into clear next steps.",
    tone: "coral",
  },
  {
    number: "02",
    title: "Field Notes",
    type: "Editorial system · 2023",
    description:
      "A flexible visual identity and digital home for a journal about the people shaping tomorrow.",
    tone: "blue",
  },
  {
    number: "03",
    title: "Common Ground",
    type: "Brand + web · 2023",
    description:
      "A friendlier way for local makers, growers, and neighbors to find each other.",
    tone: "yellow",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="site-nav" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Sachin Kulkarni home">
          SK<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="mailto:hello@sachikulkarni.com">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>

      <section className="hero" id="top">
        <p className="eyebrow">Designer · Builder · Curious human</p>
        <h1>
          Making useful things feel <em>obvious.</em>
        </h1>
        <div className="hero-bottom">
          <p className="hero-copy">
            I&apos;m Sachin Kulkarni, a multidisciplinary designer who turns
            complex problems into clear, thoughtful experiences.
          </p>
          <a className="scroll-cue" href="#work">
            <span className="scroll-dot" aria-hidden="true" />
            Scroll to explore
          </a>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <p className="section-count">(03—06)</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <div className={`project-art ${project.tone}`} aria-hidden="true">
                <span className="art-label">{project.number}</span>
                <span className="art-shape art-shape-one" />
                <span className="art-shape art-shape-two" />
              </div>
              <div className="project-meta">
                <div>
                  <p className="project-type">{project.type}</p>
                  <h2>{project.title}</h2>
                </div>
                <p className="project-description">{project.description}</p>
                <span className="project-arrow" aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-intro">
          <p className="eyebrow">A little about me</p>
          <p className="about-mark" aria-hidden="true">✳</p>
        </div>
        <div className="about-copy">
          <h2>Good work lives somewhere between empathy and a sharp point of view.</h2>
          <p>
            I work across product, brand, and the space in between. My favorite
            projects start with an ambiguous question, gather a good group of
            people around it, and end with something that earns its place in
            the world.
          </p>
          <a className="text-link" href="mailto:hello@sachikulkarni.com">
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <p>© 2024 Sachin Kulkarni</p>
        <div className="footer-links">
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.behance.net" target="_blank" rel="noreferrer">Behance</a>
          <a href="mailto:hello@sachikulkarni.com">Email</a>
        </div>
        <p>Built with intention <span aria-hidden="true">✳</span></p>
      </footer>
    </main>
  );
}
