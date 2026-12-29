import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'
import {defineField, defineType} from 'sanity'
import {blockPreview, requiredString, requiredText} from '../objects/fields'

export const confirmationType = defineType({
  name: 'confirmation',
  title: 'Bevestiging',
  type: 'object',
  icon: CheckmarkCircleIcon,
  fields: [
    requiredString('title', 'Titel'),
    requiredText('body', 'Tekst'),
    defineField({name: 'cta', title: 'Knop', type: 'cta'}),
  ],
  preview: blockPreview('Bevestiging'),
})
