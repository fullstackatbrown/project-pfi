import {PersonCard} from "../_components/PersonCard";
import {client} from "../../../sanity/lib/client";
import {peopleByGroupQuery} from "../../../sanity/queries";
import type {Person} from "../../../sanity/types";

export const revalidate = 60;

export default async function TeamPage() {
  const [team, mentors] = await Promise.all([
    client.fetch<Person[]>(peopleByGroupQuery, {group: "member"}),
    client.fetch<Person[]>(peopleByGroupQuery, {group: "mentor"}),
  ]);

  return (
    <main className="page-content">
      <h1>Our Team</h1>
      {team.length > 0 ? (
        <div className="person-grid">
          {team.map((person) => <PersonCard key={person._id} person={person} />)}
        </div>
      ) : (
        <p className="empty-state">No team members have been published yet.</p>
      )}

      <hr className="team-divider" />

      <h2 className="page-content__subheading">Mentors</h2>
      {mentors.length > 0 ? (
        <div className="person-grid">
          {mentors.map((person) => <PersonCard key={person._id} person={person} />)}
        </div>
      ) : (
        <p className="empty-state">No mentors have been published yet.</p>
      )}
    </main>
  );
}
