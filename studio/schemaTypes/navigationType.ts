import {MenuIcon} from '@sanity/icons/Menu'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const navigationType = defineType({
  name: 'navigation',
  title: 'Navigatie',
  type: 'document',
  icon: MenuIcon,
  fields: [
    defineField({
      name: 'services',
      title: 'Diensten',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'service'}]})],
      description:
        'De volgorde hier geldt overal: in het menu, op de homepage en bij de links naar diensten.',
      validation: (rule) => rule.min(1).unique().required(),
    }),
    defineField({
      name: 'links',
      title: 'Menu-items',
      type: 'array',
      of: [defineArrayMember({type: 'cta', title: 'Menu-item'})],
      description: 'Komen naast Diensten te staan.',
      validation: (rule) =>
        rule.max(4).warning('Meer dan 4 menu-items passen niet op een kleine laptop.'),
    }),
    defineField({name: 'cta', title: 'Knop', type: 'cta'}),
  ],
  preview: {prepare: () => ({title: 'Navigatie'})},
})
