export default function Home() {
  return (
    <main className="coming-soon-page">
      <nav className="coming-nav" aria-label="Site navigation">
        <a className="coming-wordmark" href="/" aria-label="Sachin Kulkarni home">
          SK<span>.</span>
        </a>
        <span className="status-pill"><i aria-hidden="true" /> In progress</span>
      </nav>

      <section className="coming-hero">
        <p className="coming-kicker">Sachin Kulkarni · Portfolio 2026</p>
        <h1>
          Something thoughtful is <em>taking shape.</em>
        </h1>
        <p className="coming-intro">
          I&apos;m putting the finishing touches on a new portfolio of work,
          ideas, and experiments. Check back soon.
        </p>
        <a className="coming-contact" href="mailto:hello@sachikulkarni.com">
          Say hello <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="coming-footer">
        <span>© 2026 Sachin Kulkarni</span>
        <span className="coming-mark" aria-hidden="true">✳</span>
        <span>More soon</span>
      </footer>
    </main>
  );
}
