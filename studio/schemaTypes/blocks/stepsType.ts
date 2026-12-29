import {StackCompactIcon} from '@sanity/icons/StackCompact'
import {defineField, defineType} from 'sanity'
import {blockPreview, optionalImage, requiredString, titleBodyItems} from '../objects/fields'

export const stepsType = defineType({
  name: 'steps',
  title: 'Stappen',
  type: 'object',
  icon: StackCompactIcon,
  fields: [
    defineField({name: 'eyebrow', title: 'Label boven de titel', type: 'string'}),
    requiredString('title', 'Titel'),
    defineField({
      name: 'lead',
      title: 'Inleiding',
      type: 'text',
      rows: 3,
      description: 'Met inleiding: tekst links, stappen rechts. Zonder inleiding en foto: kaarten.',
    }),
    optionalImage('Met foto: de foto links, de stappen rechts.'),
    titleBodyItems('Stappen (nummers komen vanzelf)'),
  ],
  preview: blockPreview('Stappen', 'image'),
})
