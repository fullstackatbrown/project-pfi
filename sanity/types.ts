export type SanityImage = {
  asset: {_ref: string};
  alt?: string;
};

export type Person = {
  _id: string;
  name: string;
  order?: number;
  role?: string;
  year?: string;
  bio?: string;
  image?: SanityImage;
  email?: string;
};

export type Event = {
  _id: string;
  eventName: string;
  eventDate: string;
  eventDescription?: string;
  topic?: string;
};

export type Coordinates = {
  lat: number;
  lng: number;
};

export type MapPlace = {
  _id: string;
  _type: "partner" | "location";
  name: string;
  address?: string;
  description?: string;
  coordinates?: Coordinates | null;
};

export type JoinUsContent = {
  heading?: string;
  intro?: string;
  mentorHeading?: string;
  mentorDescription?: string;
  mentorLinkLabel?: string;
  mentorLinkUrl?: string;
  menteeHeading?: string;
  menteeDescription?: string;
  menteeLinkLabel?: string;
  menteeLinkUrl?: string;
};

export type HomepageContent = {
  heroQuote?: string;
  missionStatement?: string;
  storyParagraphs?: Array<{
    _key?: string;
    text?: string;
  }>;
  financialLiteracyStats?: Array<{
    _key?: string;
    value?: string;
    title?: string;
    description?: string;
    sourceUrl?: string;
  }>;
  curriculumSummary?: string;
  curriculumTopics?: Array<{
    _key?: string;
    title?: string;
    description?: string;
  }>;
  // Kept for compatibility with content already stored in Sanity.
  visionStatement?: string;
  valuesStatement?: string;
};
