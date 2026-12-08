import {defineField, defineType} from 'sanity'

// Singleton: structure.ts pins this to the fixed document ID `joinUs`.
export const joinUsType = defineType({
  name: 'joinUs',
  title: 'Join Us',
  type: 'document',
  groups: [
    {name: 'intro', title: 'Intro'},
    {name: 'mentor', title: 'Mentor card'},
    {name: 'mentee', title: 'Mentee card'},
  ],
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      description: 'e.g. "Join Us in Our Mission"',
      type: 'string',
      group: 'intro',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Intro text',
      type: 'text',
      group: 'intro',
    }),
    defineField({
      name: 'mentorHeading',
      title: 'Mentor card heading',
      description: 'e.g. "Become a Mentor"',
      type: 'string',
      group: 'mentor',
    }),
    defineField({
      name: 'mentorDescription',
      title: 'Mentor card description',
      type: 'text',
      group: 'mentor',
    }),
    defineField({
      name: 'mentorLinkLabel',
      title: 'Mentor button label',
      description: 'e.g. "Mentor Application"',
      type: 'string',
      group: 'mentor',
    }),
    defineField({
      name: 'mentorLinkUrl',
      title: 'Mentor button URL',
      type: 'url',
      group: 'mentor',
      validation: (rule) => rule.uri({scheme: ['http', 'https', 'mailto']}),
    }),
    defineField({
      name: 'menteeHeading',
      title: 'Mentee card heading',
      description: 'e.g. "Become a Mentee"',
      type: 'string',
      group: 'mentee',
    }),
    defineField({
      name: 'menteeDescription',
      title: 'Mentee card description',
      type: 'text',
      group: 'mentee',
    }),
    defineField({
      name: 'menteeLinkLabel',
      title: 'Mentee button label',
      description: 'e.g. "Mentee Application"',
      type: 'string',
      group: 'mentee',
    }),
    defineField({
      name: 'menteeLinkUrl',
      title: 'Mentee button URL',
      type: 'url',
      group: 'mentee',
      validation: (rule) => rule.uri({scheme: ['http', 'https', 'mailto']}),
    }),
  ],
  preview: {
    prepare: () => ({title: 'Join Us'}),
  },
})
