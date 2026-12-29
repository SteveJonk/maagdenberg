import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {requiredString} from '../objects/fields'

export const faqTopicsType = defineType({
  name: 'faqTopics',
  title: 'Vragen per onderwerp',
  type: 'object',
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: 'topics',
      title: 'Onderwerpen',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            requiredString('title', 'Onderwerp'),
            defineField({
              name: 'faqs',
              title: 'Vragen',
              type: 'array',
              of: [defineArrayMember({type: 'reference', to: [{type: 'faq'}]})],
              validation: (rule) => rule.min(1).unique().required(),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'faqs.0.title'}},
        }),
      ],
      validation: (rule) => rule.min(1).required(),
    }),
  ],
  preview: {
    select: {a: 'topics.0.title', b: 'topics.1.title'},
    prepare: ({a, b}) => ({
      title: [a, b].filter(Boolean).join(' · ') || 'Vragen per onderwerp',
      subtitle: 'Vragen per onderwerp',
    }),
  },
})
