import {HighlightIcon} from '@sanity/icons/Highlight'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {blockPreview, requiredString} from '../objects/fields'

export const highlightType = defineType({
  name: 'highlight',
  title: 'Uitgelicht (donker vlak)',
  type: 'object',
  icon: HighlightIcon,
  fields: [
    requiredString('title', 'Titel'),
    defineField({name: 'intro', title: 'Inleiding', type: 'text', rows: 3}),
    defineField({
      name: 'checks',
      title: 'Punten met een vinkje',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'keywords',
      title: 'Trefwoorden',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({name: 'closing', title: 'Afsluiting', type: 'text', rows: 3}),
  ],
  preview: blockPreview('Uitgelicht'),
})
