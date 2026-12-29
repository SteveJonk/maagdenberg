import {BlockElementIcon} from '@sanity/icons/BlockElement'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const footerType = defineType({
  name: 'footer',
  title: 'Voettekst',
  type: 'document',
  icon: BlockElementIcon,
  fields: [
    defineField({
      name: 'links',
      title: 'Links',
      type: 'array',
      of: [defineArrayMember({type: 'cta', title: 'Link'})],
    }),
    defineField({
      name: 'copyright',
      title: 'Copyrightregel',
      type: 'string',
      description: '{{year}} wordt vanzelf het huidige jaar.',
    }),
  ],
  preview: {prepare: () => ({title: 'Voettekst'})},
})
