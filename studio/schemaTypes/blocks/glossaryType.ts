import {BookIcon} from '@sanity/icons/Book'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {blockPreview, requiredString, requiredText} from '../objects/fields'

export const glossaryType = defineType({
  name: 'glossary',
  title: 'Begrippenlijst',
  type: 'object',
  icon: BookIcon,
  fields: [
    requiredString('title', 'Titel'),
    defineField({
      name: 'items',
      title: 'Begrippen',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [requiredString('term', 'Begrip'), requiredText('meaning', 'Betekenis', 2)],
          preview: {select: {title: 'term', subtitle: 'meaning'}},
        }),
      ],
      validation: (rule) => rule.min(1).required(),
    }),
  ],
  preview: blockPreview('Begrippenlijst'),
})
