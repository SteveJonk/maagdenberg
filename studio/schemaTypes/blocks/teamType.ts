import {UserIcon} from '@sanity/icons/User'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {blockPreview, requiredImage, requiredString, requiredText} from '../objects/fields'

export const teamType = defineType({
  name: 'team',
  title: 'Team',
  type: 'object',
  icon: UserIcon,
  fields: [
    requiredString('eyebrow', 'Label boven de titel'),
    requiredString('title', 'Titel'),
    requiredText('body', 'Tekst', 4),
    defineField({
      name: 'people',
      title: 'Mensen',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'person'}]})],
      validation: (rule) => rule.min(1).unique().required(),
    }),
    defineField({name: 'quote', title: 'Uitspraak', type: 'text', rows: 2}),
    requiredImage,
  ],
  preview: blockPreview('Team', 'image'),
})
