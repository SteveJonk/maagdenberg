import {AsteriskIcon} from '@sanity/icons/Asterisk'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {requiredString} from '../objects/fields'

export const keyFactsType = defineType({
  name: 'keyFacts',
  title: 'Kerngegevens',
  type: 'object',
  icon: AsteriskIcon,
  fields: [
    defineField({
      name: 'items',
      title: 'Gegevens',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [requiredString('value', 'Gegeven'), requiredString('label', 'Toelichting')],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
      validation: (rule) => rule.min(2).max(4).required(),
    }),
  ],
  preview: {
    select: {a: 'items.0.value', b: 'items.1.value'},
    prepare: ({a, b}) => ({
      title: [a, b].filter(Boolean).join(' · ') || 'Kerngegevens',
      subtitle: 'Kerngegevens',
    }),
  },
})
