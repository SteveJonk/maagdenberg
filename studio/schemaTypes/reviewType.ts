import {StarIcon} from '@sanity/icons/Star'
import {defineField, defineType} from 'sanity'
import {requiredString, requiredText} from './objects/fields'

export const reviewType = defineType({
  name: 'review',
  title: 'Review',
  type: 'document',
  icon: StarIcon,
  fields: [
    requiredText('quote', 'Review', 4),
    requiredString('author', 'Naam'),
    defineField({
      name: 'source',
      title: 'Bron',
      type: 'string',
      description:
        'Bijvoorbeeld "Review op Google". Staat boven de review, in plaats van de sterren.',
    }),
    defineField({
      name: 'stars',
      title: 'Sterren',
      type: 'number',
      description: 'Zichtbaar als er geen bron is ingevuld.',
      validation: (rule) => [
        rule.integer().min(1).max(5),
        rule.custom((stars, {document}) =>
          stars || document?.source ? true : 'Vul een bron of het aantal sterren in.',
        ),
      ],
    }),
  ],
  preview: {select: {title: 'author', subtitle: 'quote'}},
})
