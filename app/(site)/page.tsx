import Image from "next/image";
import Link from "next/link";

const missionStatement =
  "The Personal Finance Initiative (PFI) is a student-led organization dedicated to making financial literacy and entrepreneurship education accessible, engaging, and practical for middle and high school students. Through free, interactive workshops and mentorship, we empower young people, particularly those from first-generation and low-income backgrounds, with the knowledge and confidence to make informed financial decisions to build the futures they want.";

const story = [
  "PFI was created in response to a simple but important problem: too many young people enter adulthood without the financial knowledge needed to navigate everyday decisions. For students from underserved backgrounds, this gap can be particularly consequential, as financial education is not always accessible at home or in school. We believe every student deserves the opportunity to understand money and develop the skills to build a financially secure future, regardless of their background.",
  "To us, \"built by youth, for youth\" means recognizing that young people are not just recipients of education, but active participants in shaping it. We aim to make financial education approachable and genuinely exciting. Rather than relying on traditional lectures, we design hands-on activities, games, and real-world scenarios that encourage students to ask questions and learn alongside their peers.",
];

const financialLiteracyFacts = [
  {
    value: "47%",
    title: "Average Financial Literacy Score",
    description:
      "In 2026, U.S. adults answered just 47% of financial literacy questions correctly on average, the lowest result in the 10-year history of the TIAA Institute–GFLEC Personal Finance Index.",
    source: "https://www.tiaa.org/public/institute/publication/2026/tiaa-gflec-personal-finance-index",
  },
  {
    value: "38%",
    title: "Financial Literacy Among Gen Z",
    description:
      "Gen Z respondents answered only 38% of financial literacy questions correctly on average in 2026, highlighting the need to strengthen financial education early in life.",
    source: "https://www.tiaa.org/public/institute/publication/2026/tiaa-gflec-personal-finance-index",
  },
  {
    value: "92 Points",
    title: "The Financial Literacy Gap",
    description:
      "According to the OECD's 2022 PISA assessment, U.S. students from socioeconomically advantaged backgrounds scored 92 points higher in financial literacy than their disadvantaged peers. Across participating OECD countries, advantaged students also reported greater exposure to financial products, more frequent discussions about money with their parents, and more opportunities to make independent financial decisions.",
    source:
      "https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/06/shaping-students-financial-literacy_197a8f87/c3f3dc74-en.pdf",
  },
];

const curriculumSummary =
  "PFI offers an adaptable six-week curriculum designed to introduce middle and high school students to essential concepts in personal finance and entrepreneurship. Through interactive games, collaborative challenges, and real-world simulations, our 60–75-minute workshops make financial education engaging, accessible, and directly applicable to students' everyday lives.";

export default function HomePage() {
  return (
    <main className="home-page">
      <section aria-labelledby="home-title" className="home-hero">
        <Image
          alt="Two PFI presenters beside a projected Personal Finance Initiative logo"
          className="home-hero__photo"
          fill
          priority
          sizes="100vw"
          src="/pfi-homepage-photo.jpeg"
        />
        <div aria-hidden="true" className="home-hero__title-panel" />
        <h1 className="home-hero__title" id="home-title">
          Personal Finance<br />Initiative
        </h1>
        <div aria-hidden="true" className="home-hero__green-panel home-hero__green-panel--dark" />
        <div aria-hidden="true" className="home-hero__green-panel home-hero__green-panel--light" />
        <aside className="home-hero__quote">
          <blockquote>
            The Personal Finance Initiative (PFI) is a student-led organization dedicated to making financial literacy and entrepreneurship education accessible, engaging, and practical for middle and high school students.
          </blockquote>
          <Link aria-label="Scroll to our mission" className="home-hero__cta" href="#mission">
            <svg aria-hidden="true" viewBox="0 0 64 24">
              <path d="M1 12h58M48 2l11 10-11 10" />
            </svg>
          </Link>
        </aside>
        <span aria-hidden="true" className="home-hero__mascot" />
      </section>

      <section aria-labelledby="mission-title" className="home-mission" id="mission">
        <h2 className="home-section-title" id="mission-title">Mission Statement</h2>
        <p>{missionStatement}</p>
      </section>

      <section aria-labelledby="story-title" className="home-about" id="about">
        <h2 id="story-title">Our Story: Built by Youth, for Youth</h2>
        <div className="home-story-copy">
          {story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section aria-labelledby="literacy-facts-title" className="home-info-section">
        <h2 className="home-section-title" id="literacy-facts-title">Why Financial Education Matters</h2>
        <div className="home-facts-grid">
          {financialLiteracyFacts.map(({ value, title, description, source }) => (
            <article className="home-fact-card" key={title}>
              <p className="home-fact-card__value">{value}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href={source} rel="noreferrer" target="_blank">Source</a>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="curriculum-overview-title" className="home-curriculum">
        <div>
          <h2 className="home-section-title" id="curriculum-overview-title">Our Curriculum</h2>
          <p>{curriculumSummary}</p>
        </div>
        <Link className="home-curriculum__link" href="/curriculum">Explore the curriculum</Link>
      </section>
    </main>
  );
}
