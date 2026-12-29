import {CaseIcon} from '@sanity/icons/Case'
import {defineField, defineType} from 'sanity'
import {requiredString, requiredText} from './objects/fields'

/** One of the services. Which ones show, and in what order, is set in Navigatie. */
export const serviceType = defineType({
  name: 'service',
  title: 'Dienst',
  type: 'document',
  icon: CaseIcon,
  fields: [
    requiredString('title', 'Naam'),
    defineField({
      name: 'icon',
      title: 'Icoon',
      type: 'string',
      options: {
        list: [
          {title: 'Klembord', value: 'clipboard'},
          {title: 'Stijgende lijn', value: 'trend'},
          {title: 'Munt', value: 'coin'},
          {title: 'Bliksem', value: 'bolt'},
          {title: 'Huis', value: 'house'},
          {title: 'Schild', value: 'shield'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (rule) => rule.required(),
    }),
    requiredText('teaser', 'Korte tekst', 3, 'Op de kaart op de homepage.'),
    defineField({
      name: 'page',
      title: 'Pagina',
      type: 'reference',
      to: [{type: 'page'}],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'teaser'}},
})
