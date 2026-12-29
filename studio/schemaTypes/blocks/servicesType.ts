import {CaseIcon} from '@sanity/icons/Case'
import {defineType} from 'sanity'
import {blockPreview, requiredString, requiredText} from '../objects/fields'

export const servicesType = defineType({
  name: 'services',
  title: 'Diensten',
  type: 'object',
  icon: CaseIcon,
  description: 'De kaarten zijn de diensten uit Navigatie, in dezelfde volgorde.',
  fields: [
    requiredString('eyebrow', 'Label boven de titel'),
    requiredString('title', 'Titel'),
    requiredText('lead', 'Inleiding'),
  ],
  preview: blockPreview('Diensten'),
})
