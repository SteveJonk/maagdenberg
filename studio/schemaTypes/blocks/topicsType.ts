import {TagsIcon} from '@sanity/icons/Tags'
import {defineField, defineType} from 'sanity'
import {blockPreview, requiredString, titleBodyItems} from '../objects/fields'

export const topicsType = defineType({
  name: 'topics',
  title: 'Onderwerpen',
  type: 'object',
  icon: TagsIcon,
  fields: [
    requiredString('title', 'Titel'),
    defineField({
      name: 'lead',
      title: 'Inleiding',
      type: 'text',
      rows: 2,
      description: 'Met inleiding: tekst links, lijst rechts. Zonder: kolommen naast elkaar.',
    }),
    titleBodyItems('Onderwerpen'),
  ],
  preview: blockPreview('Onderwerpen'),
})
