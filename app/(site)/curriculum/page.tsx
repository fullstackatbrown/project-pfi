import {client} from "../../../sanity/lib/client";
import {eventsQuery, homepageQuery} from "../../../sanity/queries";
import type {Event, HomepageContent} from "../../../sanity/types";

export const revalidate = 60;

function formatDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function CurriculumPage() {
  const [events, homepage] = await Promise.all([
    client.fetch<Event[]>(eventsQuery),
    client.fetch<HomepageContent | null>(homepageQuery),
  ]);
  const topics = (homepage?.curriculumTopics ?? []).filter(
    (topic): topic is { _key?: string; title: string; description: string } =>
      Boolean(topic.title && topic.description),
  );
  const hasCurriculumContent = Boolean(homepage?.curriculumSummary || topics.length > 0);

  return (
    <main className="page-content">
      <h1>Curriculum</h1>
      {hasCurriculumContent ? (
        <section aria-labelledby="curriculum-overview" className="content-section curriculum-overview">
          <h2 id="curriculum-overview">Six-week curriculum</h2>
          {homepage?.curriculumSummary && <p>{homepage.curriculumSummary}</p>}
          {topics.length > 0 && (
            <>
              <h3>Topics we teach include:</h3>
              <div className="curriculum-topic-grid">
                {topics.map(({_key, title, description}, index) => (
                  <article className="curriculum-topic" key={_key ?? `${title}-${index}`}>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      ) : (
        <p className="empty-state">Curriculum information has not been published yet.</p>
      )}

      <section aria-labelledby="events-heading" className="content-section">
        <h2 id="events-heading">Workshops &amp; events</h2>
        {events.length > 0 ? (
          <div className="event-list">
            {events.map((event) => (
              <article className="event-card" key={event._id}>
                <p className="event-card__date">{formatDate(event.eventDate)}</p>
                <h3>{event.eventName}</h3>
                {event.topic && <p className="event-card__topic">{event.topic}</p>}
                {event.eventDescription && <p>{event.eventDescription}</p>}
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state">No workshops or events have been published yet.</p>
        )}
      </section>
    </main>
  );
}
