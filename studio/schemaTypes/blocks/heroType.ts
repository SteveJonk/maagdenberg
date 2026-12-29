import {HomeIcon} from '@sanity/icons/Home'
import {defineField, defineType} from 'sanity'
import {blockPreview, requiredImage, requiredString, requiredText} from '../objects/fields'

export const heroType = defineType({
  name: 'hero',
  title: 'Opening homepage',
  type: 'object',
  icon: HomeIcon,
  fields: [
    requiredString('eyebrow', 'Label boven de titel'),
    requiredText('title', 'Titel', 2, 'Een nieuwe regel hier is ook een nieuwe regel op de site.'),
    defineField({
      name: 'titleHighlight',
      title: 'Gemarkeerd einde van de titel',
      type: 'string',
      description: 'Komt achter de titel, met een groene streep eronder.',
    }),
    requiredText('lead', 'Inleiding'),
    defineField({
      name: 'primaryCta',
      title: 'Hoofdknop',
      type: 'cta',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'secondaryCta', title: 'Tweede knop', type: 'cta'}),
    defineField({name: 'note', title: 'Regel onder de knoppen', type: 'string'}),
    requiredImage,
    defineField({name: 'badgeTitle', title: 'Kaartje op de foto: titel', type: 'string'}),
    defineField({name: 'badgeText', title: 'Kaartje op de foto: tekst', type: 'string'}),
  ],
  preview: blockPreview('Opening homepage', 'image'),
})
