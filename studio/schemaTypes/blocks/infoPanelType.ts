import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {blockPreview, requiredRichText, requiredString} from '../objects/fields'

export const infoPanelType = defineType({
  name: 'infoPanel',
  title: 'Informatie (licht vlak)',
  type: 'object',
  icon: InfoOutlineIcon,
  fields: [
    requiredString('title', 'Titel'),
    requiredRichText('body', 'Tekst', "Bij meer alinea's krijgt de laatste extra nadruk."),
    defineField({
      name: 'checks',
      title: 'Punten met een vinkje',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({name: 'link', title: 'Link', type: 'cta'}),
  ],
  preview: blockPreview('Informatie'),
})
