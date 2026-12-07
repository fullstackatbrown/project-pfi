import {defineField, defineType} from 'sanity'

export const homepageStoryParagraphType = defineType({
  name: 'homepageStoryParagraph',
  title: 'Story paragraph',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Paragraph',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'text'},
    prepare: ({title}) => ({title: title?.slice(0, 90) || 'Story paragraph'}),
  },
})

export const homepageStatType = defineType({
  name: 'homepageStat',
  title: 'Financial literacy statistic',
  type: 'object',
  fields: [
    defineField({
      name: 'value',
      title: 'Value',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sourceUrl',
      title: 'Source URL',
      type: 'url',
      validation: (rule) => rule.required().uri({scheme: ['http', 'https']}),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'value'},
    prepare: ({title, subtitle}) => ({title: title || 'Financial literacy statistic', subtitle}),
  },
})

export const homepageCurriculumTopicType = defineType({
  name: 'homepageCurriculumTopic',
  title: 'Curriculum topic',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Topic title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'title'},
    prepare: ({title}) => ({title: title || 'Curriculum topic'}),
  },
})

// Singleton: structure.ts pins this to the fixed document ID `homepage`.
export const homepageType = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'mission', title: 'Mission'},
    {name: 'story', title: 'Our story'},
    {name: 'statistics', title: 'Financial literacy statistics'},
    {name: 'curriculum', title: 'Curriculum'},
  ],
  fields: [
    defineField({
      name: 'heroQuote',
      title: 'Hero quote',
      description: 'Copy shown over the yellow panel in the home-page hero.',
      type: 'text',
      group: 'hero',
    }),
    defineField({
      name: 'missionStatement',
      title: 'Mission statement',
      description: 'The mission copy shown below the hero.',
      type: 'text',
      group: 'mission',
    }),
    defineField({
      name: 'storyParagraphs',
      title: 'Story paragraphs',
      description: 'Add each paragraph separately. Drag items to change their order.',
      type: 'array',
      of: [{type: 'homepageStoryParagraph'}],
      group: 'story',
    }),
    defineField({
      name: 'financialLiteracyStats',
      title: 'Financial literacy statistics',
      description: 'Each item appears as a statistic card. Include its source URL.',
      type: 'array',
      of: [{type: 'homepageStat'}],
      group: 'statistics',
    }),
    defineField({
      name: 'curriculumSummary',
      title: 'Curriculum summary',
      description: 'The curriculum description shown on the home page and Curriculum page.',
      type: 'text',
      group: 'curriculum',
    }),
    defineField({
      name: 'curriculumTopics',
      title: 'Curriculum topics',
      description: 'Each item appears as a topic card. Drag items to change their order.',
      type: 'array',
      of: [{type: 'homepageCurriculumTopic'}],
      group: 'curriculum',
    }),
    // Kept for compatibility with content already stored in Sanity.
    defineField({
      name: 'visionStatement',
      title: 'Vision statement',
      type: 'text',
      hidden: true,
    }),
    defineField({
      name: 'valuesStatement',
      title: 'Values statement',
      type: 'text',
      hidden: true,
    }),
  ],
  preview: {
    prepare: () => ({title: 'Homepage'}),
  },
})
