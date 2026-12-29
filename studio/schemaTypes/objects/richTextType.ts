import {LinkIcon} from '@sanity/icons/Link'
import {defineArrayMember, defineType} from 'sanity'
import {linkFields} from './linkFields'

/** Paragraphs with links in them. Deliberately no headings, lists or styling: the design decides. */
export const richTextType = defineType({
  name: 'richText',
  title: 'Tekst',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{title: 'Alinea', value: 'normal'}],
      lists: [],
      marks: {
        decorators: [],
        annotations: [
          {name: 'link', title: 'Link', type: 'object', icon: LinkIcon, fields: linkFields},
        ],
      },
    }),
  ],
})
