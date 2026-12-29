import {StarIcon} from '@sanity/icons/Star'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {blockPreview, requiredString} from '../objects/fields'

export const reviewsType = defineType({
  name: 'reviews',
  title: 'Reviews',
  type: 'object',
  icon: StarIcon,
  fields: [
    requiredString('eyebrow', 'Label boven de titel'),
    requiredString('title', 'Titel'),
    defineField({name: 'link', title: 'Knop', type: 'cta'}),
    defineField({
      name: 'reviews',
      title: 'Reviews',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'review'}]})],
      validation: (rule) => rule.min(1).unique().required(),
    }),
  ],
  preview: blockPreview('Reviews'),
})
