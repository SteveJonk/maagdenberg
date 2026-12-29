import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {blockPreview, requiredString, requiredText} from '../objects/fields'

export const faqsType = defineType({
  name: 'faqs',
  title: 'Veelgestelde vragen',
  type: 'object',
  icon: HelpCircleIcon,
  description: 'Het telefoonnummer op de knop komt uit Bedrijfsgegevens.',
  fields: [
    requiredString('eyebrow', 'Label boven de titel'),
    requiredString('title', 'Titel'),
    requiredText('intro', 'Inleiding', 2),
    defineField({name: 'link', title: 'Link', type: 'cta'}),
    defineField({
      name: 'faqs',
      title: 'Vragen',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'faq'}]})],
      validation: (rule) => rule.min(1).unique().required(),
    }),
  ],
  preview: blockPreview('Veelgestelde vragen'),
})
