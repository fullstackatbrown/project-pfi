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
            <a href="mailto:pfinance.initiative@gmail.com">pfinance.initiative@gmail.com</a>
          </p>
        </section>

        <section className="statement-card">
          <h2>Community</h2>
          <p>
            <a
              href="https://github.com/fullstackatbrown/project-pfi"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Repository
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}