import {PersonCard} from "../_components/PersonCard";
import {client} from "../../../sanity/lib/client";
import {peopleByGroupQuery} from "../../../sanity/queries";
import type {Person} from "../../../sanity/types";

export const revalidate = 60;

const documentMembers: Person[] = [
  {
    _id: "document-raymond-hu",
    name: "Raymond Hu",
    role: "Founder",
    bio: "Hi, my name is Raymond, and I’m a junior at Brown University originally from Florida. I’m the founder of the Personal Finance Initiative, which I started after a phone call with an adult who asked me how to budget for healthy food. That conversation showed me how important financial education is and inspired me to help young people build the skills and confidence to manage money from their very first paycheck. I’m passionate about financial literacy because it affects nearly every aspect of our lives, from the food we eat to the opportunities we pursue. Outside of school and my work with the initiative, I love cooking, exploring new recipes, and hiking outdoors!",
  },
  { _id: "document-anthony-larios", name: "Anthony Larios" },
  { _id: "document-julia-chun", name: "Julia Chun" },
  { _id: "document-ayaan-popatiya", name: "Ayaan Popatiya" },
];

export default async function MembersPage() {
  const members = await client.fetch<Person[]>(peopleByGroupQuery, {group: "member"});
  const visibleMembers = members.length > 0 ? members : documentMembers;

  return (
    <main className="page-content">
      <h1>Members</h1>
      {visibleMembers.length > 0 ? (
        <div className="person-grid">
          {visibleMembers.map((person) => <PersonCard key={person._id} person={person} />)}
        </div>
      ) : (
        <p className="empty-state">No members have been published yet.</p>
      )}
    </main>
  );
}
