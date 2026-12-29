import {BellIcon} from '@sanity/icons/Bell'
import {defineField, defineType} from 'sanity'
import {blockPreview, requiredImage, requiredString, requiredText} from '../objects/fields'

export const ctaBandType = defineType({
  name: 'ctaBand',
  title: 'Oproep met foto',
  type: 'object',
  icon: BellIcon,
  description: 'De tweede knop is het telefoonnummer uit Bedrijfsgegevens.',
  fields: [
    requiredString('title', 'Titel'),
    requiredText('body', 'Tekst'),
    defineField({
      name: 'cta',
      title: 'Knop',
      type: 'cta',
      validation: (rule) => rule.required(),
    }),
    requiredImage,
  ],
  preview: blockPreview('Oproep met foto', 'image'),
})
