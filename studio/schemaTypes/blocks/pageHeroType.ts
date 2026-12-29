import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'
import {blockPreview, optionalImage, requiredRichText, requiredString} from '../objects/fields'

export const pageHeroType = defineType({
  name: 'pageHero',
  title: 'Opening pagina',
  type: 'object',
  icon: ImageIcon,
  description:
    'Het kruimelpad komt vanzelf uit de paginatitel. Staan er vragen per onderwerp op de pagina, dan verschijnen die onderwerpen hier als snelkoppelingen.',
  fields: [
    requiredString('title', 'Titel'),
    requiredRichText('lead', 'Inleiding'),
    defineField({name: 'primaryCta', title: 'Hoofdknop', type: 'cta'}),
    defineField({name: 'secondaryCta', title: 'Tweede knop', type: 'cta'}),
    defineField({
      name: 'visual',
      title: 'Beeld',
      type: 'string',
      options: {
        list: [
          {title: 'Foto', value: 'photo'},
          {title: 'Tekening van panden', value: 'drawing'},
          {title: 'Geen', value: 'none'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'photo',
      validation: (rule) => rule.required(),
    }),
    {
      ...optionalImage('Verplicht als je bij Beeld voor een foto kiest.'),
      hidden: ({parent}: {parent?: {visual?: string}}) => parent?.visual !== 'photo',
    },
  ],
  validation: (rule) =>
    rule.custom((value) => {
      const block = value as {visual?: string; image?: {asset?: unknown}} | undefined
      return block?.visual === 'photo' && !block.image?.asset
        ? {message: 'Kies een foto, of een ander beeld.', path: ['image']}
        : true
    }),
  preview: blockPreview('Opening pagina', 'image'),
})
