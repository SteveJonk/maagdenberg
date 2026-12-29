import {defineType} from 'sanity'
import {requiredString} from './fields'
import {linkFields, linkPreview} from './linkFields'

export const ctaType = defineType({
  name: 'cta',
  title: 'Knop',
  type: 'object',
  fields: [requiredString('label', 'Tekst'), ...linkFields],
  preview: linkPreview,
})
