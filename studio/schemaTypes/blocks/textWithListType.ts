import {ThListIcon} from '@sanity/icons/ThList'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {blockPreview, requiredRichText, requiredString} from '../objects/fields'

export const textWithListType = defineType({
  name: 'textWithList',
  title: 'Tekst met lijst',
  type: 'object',
  icon: ThListIcon,
  fields: [
    requiredString('title', 'Titel'),
    requiredRichText('body', 'Tekst'),
    defineField({
      name: 'listType',
      title: 'Soort lijst',
      type: 'string',
      options: {
        list: [
          {title: 'Voordelen (met vinkjes)', value: 'benefits'},
          {title: 'Onderwerpen', value: 'topics'},
          {title: 'Met uitleg per punt', value: 'explained'},
        ],
        layout: 'radio',
      },
      initialValue: 'benefits',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'listTitle', title: 'Titel van de lijst', type: 'string'}),
    defineField({
      name: 'items',
      title: 'Lijst',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            requiredString('text', 'Tekst'),
            defineField({
              name: 'description',
              title: 'Uitleg',
              type: 'richText',
              description: 'Alleen zichtbaar bij de lijst "Met uitleg per punt".',
            }),
          ],
          preview: {select: {title: 'text'}},
        }),
      ],
      validation: (rule) => rule.min(1).required(),
    }),
  ],
  preview: blockPreview('Tekst met lijst'),
})
