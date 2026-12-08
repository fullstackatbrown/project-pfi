export const peopleByGroupQuery = `
  *[_type == "person" && group == $group] | order(order asc, name asc) {
    _id,
    name,
    order,
    role,
    year,
    bio,
    image { asset, alt },
    email,
  }
`;

export const eventsQuery = `
  *[_type == "event"] | order(eventDate asc) {
    _id,
    eventName,
    eventDate,
    eventDescription,
    topic
  }
`;

// Everything that can appear on the /map page: partners and locations.
export const mapPlacesQuery = `
  *[_type in ["partner", "location"]] | order(name asc) {
    _id,
    _type,
    name,
    address,
    description,
    "coordinates": coordinates{lat, lng}
  }
`;

export const joinUsQuery = `
  *[_type == "joinUs" && _id == "joinUs"][0] {
    heading,
    intro,
    mentorHeading,
    mentorDescription,
    mentorLinkLabel,
    mentorLinkUrl,
    menteeHeading,
    menteeDescription,
    menteeLinkLabel,
    menteeLinkUrl
  }
`;

export const homepageQuery = `
  *[_type == "homepage" && _id == "homepage"][0] {
    heroQuote,
    missionStatement,
    storyParagraphs[]{
      _key,
      text
    },
    financialLiteracyStats[]{
      _key,
      value,
      title,
      description,
      sourceUrl
    },
    curriculumSummary,
    curriculumTopics[]{
      _key,
      title,
      description
    }
  }
`;
