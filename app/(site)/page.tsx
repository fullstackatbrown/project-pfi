import Image from "next/image";
import Link from "next/link";
import {client} from "../../sanity/lib/client";
import {homepageQuery} from "../../sanity/queries";
import type {HomepageContent} from "../../sanity/types";

export const revalidate = 60;

export default async function HomePage() {
  const homepage = await client.fetch<HomepageContent | null>(homepageQuery);
  const storyParagraphs = (homepage?.storyParagraphs ?? []).filter(
    (paragraph): paragraph is { _key?: string; text: string } => Boolean(paragraph.text),
  );
  const financialLiteracyStats = (homepage?.financialLiteracyStats ?? []).filter(
    (stat): stat is { _key?: string; value: string; title: string; description: string; sourceUrl?: string } =>
      Boolean(stat.value && stat.title && stat.description),
  );
  const hasHomepageContent = Boolean(
    homepage?.heroQuote || homepage?.missionStatement || storyParagraphs.length ||
    financialLiteracyStats.length || homepage?.curriculumSummary,
  );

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
          {homepage?.heroQuote && <blockquote>{homepage.heroQuote}</blockquote>}
          <Link aria-label="Scroll to our mission" className="home-hero__cta" href="#mission">
            <svg aria-hidden="true" viewBox="0 0 64 24">
              <path d="M1 12h58M48 2l11 10-11 10" />
            </svg>
          </Link>
        </aside>
        <span aria-hidden="true" className="home-hero__mascot" />
      </section>

      {!hasHomepageContent && (
        <p className="empty-state home-content-empty">Homepage copy hasn’t been published yet. Add it to the Homepage document in Studio.</p>
      )}

      {homepage?.missionStatement && (
        <section aria-labelledby="mission-title" className="home-mission" id="mission">
          <h2 className="home-section-title" id="mission-title">Mission Statement</h2>
          <p>{homepage.missionStatement}</p>
        </section>
      )}

      {storyParagraphs.length > 0 && (
        <section aria-labelledby="story-title" className="home-about" id="about">
          <h2 id="story-title">Our Story: Built by Youth, for Youth</h2>
          <div className="home-story-copy">
            {storyParagraphs.map((paragraph, index) => (
              <p key={paragraph._key ?? `story-${index}`}>{paragraph.text}</p>
            ))}
          </div>
        </section>
      )}

      {financialLiteracyStats.length > 0 && (
        <section aria-labelledby="literacy-facts-title" className="home-info-section">
          <h2 className="home-section-title" id="literacy-facts-title">Why Financial Education Matters</h2>
          <div className="home-facts-grid">
            {financialLiteracyStats.map(({_key, value, title, description, sourceUrl}, index) => (
              <article className="home-fact-card" key={_key ?? `${title}-${index}`}>
                <p className="home-fact-card__value">{value}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                {sourceUrl && <a href={sourceUrl} rel="noreferrer" target="_blank">Source</a>}
              </article>
            ))}
          </div>
        </section>
      )}

      {homepage?.curriculumSummary && (
        <section aria-labelledby="curriculum-overview-title" className="home-curriculum">
          <div>
            <h2 className="home-section-title" id="curriculum-overview-title">Our Curriculum</h2>
            <p>{homepage.curriculumSummary}</p>
          </div>
          <Link className="home-curriculum__link" href="/curriculum">Explore the curriculum</Link>
        </section>
      )}
    </main>
  );
}
