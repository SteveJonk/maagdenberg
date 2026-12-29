import {PinIcon} from '@sanity/icons/Pin'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {blockPreview, requiredString} from '../objects/fields'

const CHANNELS = [
  {title: 'Telefoon', value: 'phone'},
  {title: 'E-mail', value: 'email'},
  {title: 'Route', value: 'route'},
  {title: 'Facebook', value: 'facebook'},
]

export const contactOptionsType = defineType({
  name: 'contactOptions',
  title: 'Contactmogelijkheden',
  type: 'object',
  icon: PinIcon,
  description: 'Nummers en adressen komen uit Bedrijfsgegevens.',
  fields: [
    requiredString('title', 'Titel'),
    defineField({
      name: 'items',
      title: 'Mogelijkheden',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'channel',
              title: 'Soort',
              type: 'string',
              options: {list: CHANNELS, layout: 'radio', direction: 'horizontal'},
              validation: (rule) => rule.required(),
            }),
            requiredString('body', 'Toelichting'),
          ],
          preview: {
            select: {channel: 'channel', subtitle: 'body'},
            prepare: ({channel, subtitle}) => ({
              title: CHANNELS.find(({value}) => value === channel)?.title ?? 'Contact',
              subtitle,
            }),
          },
        }),
      ],
      validation: (rule) => rule.min(1).required(),
    }),
  ],
  preview: blockPreview('Contactmogelijkheden'),
})
