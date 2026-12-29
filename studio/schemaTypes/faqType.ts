import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {defineType} from 'sanity'
import {requiredRichText, requiredString} from './objects/fields'

export const faqType = defineType({
  name: 'faq',
  title: 'Vraag',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [requiredString('title', 'Vraag'), requiredRichText('answer', 'Antwoord')],
  preview: {select: {title: 'title'}},
})
