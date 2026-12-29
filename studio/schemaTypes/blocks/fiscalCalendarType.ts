import {CalendarIcon} from '@sanity/icons/Calendar'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {blockPreview, requiredString, requiredText} from '../objects/fields'

export const fiscalCalendarType = defineType({
  name: 'fiscalCalendar',
  title: 'Fiscale kalender',
  type: 'object',
  icon: CalendarIcon,
  description: 'De eerstvolgende datum krijgt op de site vanzelf een label.',
  fields: [
    requiredString('title', 'Titel'),
    requiredText('intro', 'Inleiding'),
    defineField({
      name: 'deadlines',
      title: 'Datums',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'date',
              title: 'Datum',
              type: 'date',
              options: {dateFormat: 'D MMMM YYYY'},
              validation: (rule) => rule.required(),
            }),
            requiredString('topic', 'Onderwerp'),
            requiredString('body', 'Toelichting'),
          ],
          preview: {select: {title: 'date', subtitle: 'topic'}},
        }),
      ],
      validation: (rule) => rule.min(1).required(),
    }),
  ],
  preview: blockPreview('Fiscale kalender'),
})
