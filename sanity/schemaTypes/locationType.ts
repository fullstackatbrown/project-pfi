import {defineField, defineType} from 'sanity'
import {coordinatesField} from './coordinatesField'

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
            description: 'Street address. Use "Find pin from address" under Map pin to place it on the map.'
        }),
        coordinatesField,
        defineField({
            name: 'description',
            type: 'text',
            rows: 4,
        }),
    ],
    preview: {
        select: {title: 'name', subtitle: 'address'},
    },
})