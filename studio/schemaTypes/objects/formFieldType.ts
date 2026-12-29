import {defineArrayMember, defineField, defineType, type ArrayRule} from 'sanity'

/** Hide a setting unless the field's input type is one of these. */
const onlyFor =
  (...types: string[]) =>
  ({parent}: {parent?: {type?: string}}) =>
    !types.includes(parent?.type ?? '')

/** The opposite: hide a setting *for* these input types. */
const notFor =
  (...types: string[]) =>
  ({parent}: {parent?: {type?: string}}) =>
    types.includes(parent?.type ?? '')

/** Without choices a required field can never be filled in, so the form cannot be sent. */
const needsOptions = (type: string) => (rule: ArrayRule<unknown[]>) =>
  rule.custom((options, context) =>
    (context.parent as {type?: string} | undefined)?.type === type && !options?.length
      ? 'Voeg minstens één keuze toe.'
      : true,
  )

/**
 * One input in a form.
 *
 * `name` is the key the answer is submitted and mailed under, so it is
 * constrained to something safe to put in a URL and an e-mail table. `width`
 * is what lets two fields share a row — see `toFieldRows` in the app's
 * `src/lib/form-fields.ts`.
 */
export const formFieldType = defineType({
  name: 'formField',
  title: 'Veld',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Technische naam',
      type: 'string',
      description:
        'Waaronder het antwoord wordt verstuurd. Letters, cijfers, - en _; geen spaties.',
      validation: (rule) =>
        rule
          .required()
          .regex(/^[a-zA-Z][a-zA-Z0-9_-]*$/, {name: 'veldnaam'})
          .error('Begin met een letter en gebruik alleen letters, cijfers, - of _.'),
    }),
    defineField({
      name: 'type',
      title: 'Soort',
      type: 'string',
      initialValue: 'text',
      options: {
        list: [
          {title: 'Tekst', value: 'text'},
          {title: 'E-mail', value: 'email'},
          {title: 'Telefoon', value: 'tel'},
          {title: 'Webadres', value: 'url'},
          {title: 'Tekstvak', value: 'textarea'},
          {title: 'Keuzelijst', value: 'select'},
          {title: 'Keuzerondjes', value: 'radio'},
          {title: 'Selectievakjes', value: 'checkbox'},
          {title: 'Bestand', value: 'file'},
          {title: 'Verborgen veld', value: 'hidden'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'defaultValue',
      title: 'Waarde',
      type: 'string',
      description:
        'Wordt meegestuurd met het formulier. {{path}} wordt vanzelf de pagina waarop het formulier is ingevuld.',
      hidden: onlyFor('hidden'),
      validation: (rule) =>
        rule.custom((value, context) =>
          (context.parent as {type?: string} | undefined)?.type === 'hidden' && !value
            ? 'Een verborgen veld zonder waarde verstuurt niets.'
            : true,
        ),
    }),
    defineField({
      name: 'width',
      title: 'Breedte',
      type: 'string',
      initialValue: 'full',
      description: 'Twee halve velden achter elkaar staan op een breed scherm naast elkaar.',
      options: {
        list: [
          {title: 'Hele breedte', value: 'full'},
          {title: 'Halve breedte', value: 'half'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      hidden: notFor('hidden'),
    }),
    defineField({
      name: 'isRequired',
      title: 'Verplicht',
      type: 'boolean',
      initialValue: false,
      hidden: notFor('hidden'),
    }),
    defineField({
      name: 'placeholder',
      title: 'Voorbeeldtekst',
      type: 'string',
      description:
        'Bij een keuzelijst wordt dit de lege eerste keuze (bijvoorbeeld "Maak een keuze"). Leeg = de eerste keuze staat vooraf aan.',
      hidden: onlyFor('text', 'email', 'tel', 'url', 'textarea', 'select'),
    }),
    defineField({
      name: 'helpText',
      title: 'Hulptekst',
      type: 'string',
      description: 'Kleine tekst onder het veld. Een link maak je zo: [tekst](https://adres).',
      hidden: notFor('hidden'),
    }),
    defineField({
      name: 'selectOptions',
      title: 'Keuzes in de lijst',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      hidden: onlyFor('select'),
      validation: needsOptions('select'),
    }),
    defineField({
      name: 'radioOptions',
      title: 'Keuzes',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      hidden: onlyFor('radio'),
      validation: needsOptions('radio'),
    }),
    defineField({
      name: 'checkboxOptions',
      title: 'Vakjes',
      type: 'array',
      of: [defineArrayMember({type: 'text', rows: 2})],
      description: 'Eén vakje per keuze. Een link maak je zo: [tekst](https://adres).',
      hidden: onlyFor('checkbox'),
      validation: needsOptions('checkbox'),
    }),
  ],
  preview: {
    select: {title: 'label', type: 'type', isRequired: 'isRequired'},
    prepare({title, type, isRequired}) {
      return {
        title: title || 'Veld',
        subtitle: [type, isRequired ? 'verplicht' : null].filter(Boolean).join(' · '),
      }
    },
  },
})
