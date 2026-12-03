export type SanityImage = {
  asset: {_ref: string};
  alt?: string;
};

export type Person = {
  _id: string;
  name: string;
  role?: string;
  year?: string;
  bio?: string;
  image?: SanityImage;
};

export type Event = {
  _id: string;
  eventName: string;
  eventDate: string;
  eventDescription?: string;
  topic?: string;
};

export type Partner = {
  _id: string;
  name: string;
  address?: string;
  description?: string;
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
};
