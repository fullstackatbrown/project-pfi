import {client} from "../../../sanity/lib/client";
import {joinUsQuery} from "../../../sanity/queries";
import type {JoinUsContent} from "../../../sanity/types";

export const revalidate = 60;

export default async function JoinUsPage() {
  const joinUs = await client.fetch<JoinUsContent | null>(joinUsQuery);
  const hasCards = Boolean(joinUs?.mentorLinkUrl || joinUs?.menteeLinkUrl);

  return (
    <main className="page-content">
      <h1>{joinUs?.heading || "Join Us in Our Mission"}</h1>
      {joinUs?.intro && <p className="join-us__intro">{joinUs.intro}</p>}

      {hasCards ? (
        <div className="join-us__grid">
          {joinUs?.mentorLinkUrl && (
            <article className="join-us__card join-us__card--mentor">
              <h2>{joinUs.mentorHeading || "Become a Mentor"}</h2>
              {joinUs.mentorDescription && <p>{joinUs.mentorDescription}</p>}
              <a
                className="join-us__link join-us__link--mentor"
                href={joinUs.mentorLinkUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                {joinUs.mentorLinkLabel || "Mentor Application"}
              </a>
            </article>
          )}
          {joinUs?.menteeLinkUrl && (
            <article className="join-us__card join-us__card--mentee">
              <h2>{joinUs.menteeHeading || "Become a Mentee"}</h2>
              {joinUs.menteeDescription && <p>{joinUs.menteeDescription}</p>}
              <a
                className="join-us__link join-us__link--mentee"
                href={joinUs.menteeLinkUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                {joinUs.menteeLinkLabel || "Mentee Application"}
              </a>
            </article>
          )}
        </div>
      ) : (
        <p className="empty-state">Join Us cards haven&rsquo;t been published yet. Add them to the Join Us document in Studio.</p>
      )}
    </main>
  );
}
