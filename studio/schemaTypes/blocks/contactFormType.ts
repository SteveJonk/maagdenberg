import {CommentIcon} from '@sanity/icons/Comment'
import {defineField, defineType} from 'sanity'
import {blockPreview, requiredString, requiredText} from '../objects/fields'

type FormOptions = {fields?: string[] | null; steps?: string[] | null} | null

/**
 * A form from Formulieren, with the contact details beside it. The form is a
 * reference, so the same one can appear on several pages.
 */
export const contactFormType = defineType({
  name: 'contactForm',
  title: 'Contactformulier',
  type: 'object',
  icon: CommentIcon,
  description: 'Adres, telefoon, e-mail en openingstijden komen uit Bedrijfsgegevens.',
  fields: [
    requiredString('title', 'Titel'),
    requiredText('body', 'Tekst'),
    defineField({
      name: 'form',
      title: 'Formulier',
      type: 'reference',
      to: [{type: 'form'}],
      description: 'De velden pas je aan onder Formulieren.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subject',
      title: 'Vooraf gekozen onderwerp',
      type: 'string',
      description:
        'Moet precies zo in een keuzelijst van het formulier staan. Leeg = de eerste keuze.',
      validation: (rule) =>
        rule.custom(async (subject, context) => {
          const form = (context.parent as {form?: {_ref?: string}} | undefined)?.form?._ref
          if (!subject || !form) return true
          const options = await context
            .getClient({apiVersion: '2025-02-19'})
            .fetch<FormOptions>(
              `*[_id == $form][0]{"fields": fields[].selectOptions[], "steps": steps[].fields[].selectOptions[]}`,
              {form},
            )
          const known = [...(options?.fields ?? []), ...(options?.steps ?? [])].filter(Boolean)
          return (
            known.includes(subject) || `Geen keuze in dit formulier. Mogelijk: ${known.join(', ')}`
          )
        }),
    }),
  ],
  preview: blockPreview('Contactformulier'),
})
