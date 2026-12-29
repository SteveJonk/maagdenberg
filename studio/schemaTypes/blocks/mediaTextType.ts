import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'
import {blockPreview, requiredImage, requiredRichText, requiredString} from '../objects/fields'

export const mediaTextType = defineType({
  name: 'mediaText',
  title: 'Tekst met foto',
  type: 'object',
  icon: ImageIcon,
  fields: [
    requiredString('title', 'Titel'),
    requiredRichText('body', 'Tekst'),
    defineField({name: 'closing', title: 'Slotzin', type: 'string'}),
    defineField({
      name: 'cta',
      title: 'Knop',
      type: 'cta',
      description: 'Met een knop wordt de foto staand, zonder knop liggend.',
    }),
    requiredImage,
  ],
  preview: blockPreview('Tekst met foto', 'image'),
})
