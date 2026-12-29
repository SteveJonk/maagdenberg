import {LinkIcon} from '@sanity/icons/Link'
import {defineType} from 'sanity'
import {blockPreview, requiredString} from '../objects/fields'

export const serviceLinksType = defineType({
  name: 'serviceLinks',
  title: 'Links naar diensten',
  type: 'object',
  icon: LinkIcon,
  description:
    'De links zijn de diensten uit Navigatie. De dienst van de pagina zelf valt vanzelf weg.',
  fields: [requiredString('title', 'Titel')],
  preview: blockPreview('Links naar diensten'),
})
