export default function ContactPage() {
  return (
    <main className="page-content">
      <h1>Contact</h1>
      <p className="empty-state">
        Get in touch with the team or reach out through the channels below.
      </p>

      <div className="statement-grid">
        <section className="statement-card">
          <h2>Email</h2>
          <p>
            <a href="mailto:contact@example.org">contact@example.org</a>
          </p>
        </section>

        <section className="statement-card">
          <h2>Community</h2>
          <p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Organization
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}