import {client} from "../../../sanity/lib/client";
import {eventsQuery} from "../../../sanity/queries";
import type {Event} from "../../../sanity/types";

export const revalidate = 60;

const curriculumDescription =
  "PFI offers an adaptable six-week curriculum designed to introduce middle and high school students to essential concepts in personal finance and entrepreneurship. Through interactive games, collaborative challenges, and real-world simulations, our 60–75-minute workshops make financial education engaging, accessible, and directly applicable to students’ everyday lives.";

const topics = [
  {
    title: "Budgeting and Smart Spending",
    description: "Understanding needs versus wants, managing expenses, and making informed spending decisions.",
  },
  {
    title: "Saving and Financial Goal Setting",
    description: "Developing healthy saving habits, preparing for unexpected expenses, and planning for future financial goals.",
  },
  {
    title: "Banking and Money Management",
    description: "Exploring bank accounts, financial institutions, and everyday tools for managing money.",
  },
  {
    title: "Credit and Debt",
    description: "Understanding credit scores, interest rates, borrowing, and responsible debt management.",
  },
  {
    title: "Investing and Wealth Building",
    description: "Introducing compound interest, diversification, risk, and long-term investing strategies.",
  },
  {
    title: "Entrepreneurship and Innovation",
    description: "Identifying real-world problems, developing creative business solutions, and learning the fundamentals of starting a business.",
  },
  {
    title: "Business Pitching and Presentation",
    description: "Building communication, teamwork, and problem-solving skills by developing and presenting entrepreneurial ideas.",
  },
];

function formatDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function CurriculumPage() {
  const events = await client.fetch<Event[]>(eventsQuery);

  return (
    <main className="page-content">
      <h1>Curriculum</h1>
      <section aria-labelledby="curriculum-overview" className="content-section curriculum-overview">
        <h2 id="curriculum-overview">Six-week curriculum</h2>
        <p>{curriculumDescription}</p>
        <h3>Topics we teach include:</h3>
        <div className="curriculum-topic-grid">
          {topics.map(({title, description}) => (
            <article className="curriculum-topic" key={title}>
              <h4>{title}</h4>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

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
