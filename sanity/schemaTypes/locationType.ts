import {defineField, defineType} from 'sanity'

export const locationType = defineType({
    name: 'location',
    title: 'Location',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'address',
            type: 'string',
            description: 'Street address, used to place the location on the map'
        }),
    ],
    preview: {
        select: {title: 'name', subtitle: 'address'},
    },
})