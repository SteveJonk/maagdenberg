import {BlockquoteIcon} from '@sanity/icons/Blockquote'
import {defineType} from 'sanity'
import {blockPreview, requiredText} from '../objects/fields'

export const statementType = defineType({
  name: 'statement',
  title: 'Stelling',
  type: 'object',
  icon: BlockquoteIcon,
  fields: [requiredText('title', 'Stelling of vraag'), requiredText('body', 'Tekst', 4)],
  preview: blockPreview('Stelling'),
})
