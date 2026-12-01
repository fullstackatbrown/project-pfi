import {client} from "../../../sanity/lib/client";
import {partnersQuery} from "../../../sanity/queries";
import type {Partner} from "../../../sanity/types";

export const revalidate = 60;

const documentPartners: Partner[] = [
  {
    _id: "document-barrington-public-library",
    name: "Barrington Public Library",
    address: "281 County Road, Barrington, RI 02806",
    description:
      "PFI launched its initial financial literacy programming at Barrington Public Library, introducing approximately 20 students to financial concepts. Following the pilot's success, PFI was invited to return for additional programming and has expanded since.",
  },
  {
    _id: "document-boys-and-girls-clubs-of-providence",
    name: "Boys & Girls Clubs of Providence",
    address: "550 Wickenden Street, Providence, RI 02903",
    description:
      "Through our partnership with Boys & Girls Clubs of Providence, PFI works to expand access to practical financial education for local youth, particularly students from low-income backgrounds.",
  },
  {
    _id: "document-community-libraries-of-providence",
    name: "Community Libraries of Providence",
    description:
      "PFI partners with Community Libraries of Providence to bring free, community-based financial literacy and entrepreneurship programming to youth across Providence neighborhoods.",
  },
  {
    _id: "document-beautiful-day",
    name: "Beautiful Day",
    address: "66 Benefit Street, Providence, RI 02904 (organizational mailing address)",
    description:
      "PFI collaborates with Beautiful Day, a nonprofit social enterprise supporting refugees through employment training and education, to expand access to practical financial literacy and entrepreneurship education for refugee youth navigating new educational and economic opportunities.",
  },
  {
    _id: "document-harvest-kitchen",
    name: "Harvest Kitchen",
    address: "10 Sims Avenue, Unit 109, Providence, RI 02909",
    description:
      "PFI partners with Harvest Kitchen, a youth culinary job-training program operated by Farm Fresh Rhode Island, to provide at-risk youth with practical financial literacy education.",
  },
];

export default async function MapPage() {
  const partners = await client.fetch<Partner[]>(partnersQuery);
  const visiblePartners = partners.length > 0 ? partners : documentPartners;

  return (
    <main className="page-content">
      <h1>Map</h1>
      {visiblePartners.length > 0 ? (
        <div className="location-list">
          {visiblePartners.map((partner) => (
            <article className="location-card" key={partner._id}>
              <h2>{partner.name}</h2>
              {partner.address && <p className="location-card__address">{partner.address}</p>}
              {partner.description && <p>{partner.description}</p>}
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state">No partner locations have been published yet.</p>
      )}
    </main>
  );
}
