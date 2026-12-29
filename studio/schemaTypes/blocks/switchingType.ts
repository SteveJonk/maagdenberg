import {TransferIcon} from '@sanity/icons/Transfer'
import {defineField, defineType} from 'sanity'
import {blockPreview, requiredString, requiredText, titleBodyItems} from '../objects/fields'

export const switchingType = defineType({
  name: 'switching',
  title: 'Overstappen',
  type: 'object',
  icon: TransferIcon,
  fields: [
    requiredString('eyebrow', 'Label boven de titel'),
    requiredString('title', 'Titel'),
    requiredText('body', 'Tekst'),
    defineField({name: 'cta', title: 'Knop', type: 'cta'}),
    titleBodyItems('Stappen (nummers komen vanzelf)'),
  ],
  preview: blockPreview('Overstappen'),
})
