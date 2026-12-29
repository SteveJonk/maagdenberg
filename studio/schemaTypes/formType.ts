import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** Multi-step forms keep their fields under `steps`, simple ones under `fields`. */
const isSteps = (document?: Record<string, unknown>) => document?.mode === 'steps'

/**
 * Every form on the site. One page of fields by default; switch **Type** to
 * "In steps" to spread the same fields over steps with a progress bar.
 *
 * A form is a document, not a block, so the same one can be dropped onto
 * several pages. Submitting goes through the app's /api/submit-form, and the
 * shared mail settings live in `formGeneralSettings`.
 */
export const formType = defineType({
  name: 'form',
  title: 'Formulier',
  type: 'document',
  icon: EnvelopeIcon,
  groups: [
    {name: 'content', title: 'Velden', default: true},
    {name: 'labels', title: 'Knoppen en bevestiging'},
    {name: 'mail', title: 'E-mail'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      description: 'Naam van het formulier. Alleen op de site te zien als "Titel tonen" aan staat.',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'showTitle',
      title: 'Titel tonen',
      type: 'boolean',
      initialValue: true,
      group: 'content',
    }),
    defineField({
      name: 'intro',
      title: 'Regel onder de titel',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'mode',
      title: 'Soort',
      type: 'string',
      initialValue: 'simple',
      group: 'content',
      description:
        'In stappen toont een voortgangsbalk en een knop "Volgende", en controleert elke stap voor je verder gaat.',
      options: {
        list: [
          {title: 'Eén pagina', value: 'simple'},
          {title: 'In stappen', value: 'steps'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'fields',
      title: 'Velden',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'formField'})],
      hidden: ({document}) => isSteps(document),
      // Only required in the mode that uses it — a hidden required field would
      // otherwise block publishing with no visible explanation.
      validation: (rule) =>
        rule.custom((value, context) =>
          isSteps(context.document) || (Array.isArray(value) && value.length > 0)
            ? true
            : 'Voeg minstens één veld toe.',
        ),
    }),
    defineField({
      name: 'steps',
      title: 'Stappen',
      type: 'array',
      group: 'content',
      hidden: ({document}) => !isSteps(document),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'formStep',
          fields: [
            defineField({
              name: 'title',
              title: 'Titel',
              type: 'string',
              description: 'Mag leeg blijven.',
            }),
            defineField({
              name: 'fields',
              title: 'Velden',
              type: 'array',
              of: [defineArrayMember({type: 'formField'})],
              validation: (rule) => rule.min(1).required(),
            }),
          ],
          preview: {
            select: {title: 'title', fields: 'fields'},
            prepare({title, fields}) {
              const count = Array.isArray(fields) ? fields.length : 0
              return {
                title: title || 'Stap',
                subtitle: `${count} ${count === 1 ? 'veld' : 'velden'}`,
              }
            },
          },
        }),
      ],
      validation: (rule) =>
        rule.custom((value, context) =>
          !isSteps(context.document) || (Array.isArray(value) && value.length > 0)
            ? true
            : 'Voeg minstens één stap toe.',
        ),
    }),
    defineField({
      name: 'submitButtonText',
      title: 'Knop Versturen',
      type: 'string',
      initialValue: 'Verstuur',
      group: 'labels',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'nextButtonText',
      title: 'Knop Volgende',
      type: 'string',
      initialValue: 'Volgende',
      group: 'labels',
      hidden: ({document}) => !isSteps(document),
    }),
    defineField({
      name: 'backButtonText',
      title: 'Knop Terug',
      type: 'string',
      initialValue: 'Terug',
      group: 'labels',
      hidden: ({document}) => !isSteps(document),
    }),
    defineField({
      name: 'redirectAfterSubmit',
      title: 'Na versturen naar een andere pagina',
      type: 'boolean',
      initialValue: false,
      group: 'labels',
      description:
        'Aan: de bezoeker gaat na het versturen naar een andere pagina, zoals de bedankpagina. Uit: de bevestiging hieronder verschijnt.',
    }),
    defineField({
      name: 'redirectLink',
      title: 'Naar welke pagina',
      type: 'link',
      group: 'labels',
      hidden: ({document}) => !document?.redirectAfterSubmit,
      validation: (rule) =>
        rule.custom((value, context) => {
          if (!context.document?.redirectAfterSubmit) return true
          const link = value as {linkType?: string} | undefined
          if (!link?.linkType) return 'Kies een pagina of vul een adres in.'
          // The link object validates its own halves; this only catches an
          // empty object, which those rules never see.
          return true
        }),
    }),
    defineField({
      name: 'successTitle',
      title: 'Bevestiging: titel',
      type: 'string',
      description: 'Komt na het versturen op de plek van het formulier.',
      group: 'labels',
      hidden: ({document}) => Boolean(document?.redirectAfterSubmit),
      // Not required while redirecting: the confirmation is never rendered, and
      // a hidden required field would block publishing with no visible reason.
      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.redirectAfterSubmit || value
            ? true
            : 'Vul een titel voor de bevestiging in.',
        ),
    }),
    defineField({
      name: 'successBody',
      title: 'Bevestiging: tekst',
      type: 'text',
      rows: 3,
      group: 'labels',
      hidden: ({document}) => Boolean(document?.redirectAfterSubmit),
      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.redirectAfterSubmit || value
            ? true
            : 'Vul een tekst voor de bevestiging in.',
        ),
    }),
    defineField({
      name: 'mailRecipients',
      title: 'Ontvangers',
      type: 'string',
      group: 'mail',
      description:
        "Meerdere adressen mag, met komma's ertussen. Leeg = het adres uit Formulierinstellingen. Let op: dit adres is op te vragen door wie de techniek van de site kent.",
      validation: (rule) =>
        rule.custom((value) => {
          if (!value) return true
          const bad = value
            .split(',')
            .map((address) => address.trim())
            .filter((address) => address && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address))
          return bad.length ? `Geen geldig e-mailadres: ${bad.join(', ')}` : true
        }),
    }),
    defineField({
      name: 'mailSubject',
      title: 'Onderwerp',
      type: 'string',
      group: 'mail',
      description: 'Van de mail aan de ontvangers. Leeg = de tekst uit Formulierinstellingen.',
    }),
    defineField({
      name: 'mailMessage',
      title: 'Bericht',
      type: 'text',
      rows: 4,
      group: 'mail',
      description: 'Inleiding boven de antwoorden. Leeg = de tekst uit Formulierinstellingen.',
    }),
    defineField({
      name: 'sendCopyToSubmitter',
      title: 'Ook een mail naar de invuller',
      type: 'boolean',
      initialValue: false,
      group: 'mail',
      description:
        "Gaat naar het eerste e-mailveld van dit formulier. Zonder zo'n veld gebeurt er niets.",
    }),
    defineField({
      name: 'copySubject',
      title: 'Onderwerp (mail aan de invuller)',
      type: 'string',
      group: 'mail',
      hidden: ({document}) => !document?.sendCopyToSubmitter,
      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.sendCopyToSubmitter && !value
            ? 'Vul een onderwerp in voor de mail aan de invuller.'
            : true,
        ),
    }),
    defineField({
      name: 'copyMessage',
      title: 'Bericht (mail aan de invuller)',
      type: 'text',
      rows: 4,
      group: 'mail',
      hidden: ({document}) => !document?.sendCopyToSubmitter,
      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.sendCopyToSubmitter && !value
            ? 'Vul een bericht in voor de mail aan de invuller.'
            : true,
        ),
    }),
  ],
  preview: {
    select: {title: 'title', mode: 'mode', fields: 'fields', steps: 'steps'},
    prepare({title, mode, fields, steps}) {
      const list = mode === 'steps' ? steps : fields
      const count = Array.isArray(list) ? list.length : 0
      return {
        title: title || 'Formulier',
        subtitle:
          mode === 'steps'
            ? `In stappen · ${count} ${count === 1 ? 'stap' : 'stappen'}`
            : `Eén pagina · ${count} ${count === 1 ? 'veld' : 'velden'}`,
      }
    },
  },
})
