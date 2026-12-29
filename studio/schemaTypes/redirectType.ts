import {ArrowRightIcon} from '@sanity/icons/ArrowRight'
import {defineField, defineType} from 'sanity'

// Deliberately strict: Next parses both ends as path patterns, so a stray `:`,
// `(` or `*` would fail the build of the whole site.
const PATH = /^\/([\w.~%-]+(\/|$))*$/
const FULL_URL = /^https?:\/\/[\w.-]+(:\d+)?([/?#][^\s:(){}*+\\]*)?$/

const withoutTrailingSlash = (path: string) => path.replace(/(.)\/$/, '$1')

/** A path the site sends on to another URL. Read by app/next.config.ts at build time. */
export const redirectType = defineType({
  name: 'redirect',
  title: 'Doorverwijzing',
  type: 'document',
  icon: ArrowRightIcon,
  description:
    'Wordt gelezen bij het bouwen van de site: een wijziging gaat pas live bij de volgende publicatie van de site zelf.',
  fields: [
    defineField({
      name: 'source',
      title: 'Van (oud adres)',
      type: 'string',
      description: 'Alleen het pad, bijvoorbeeld /oude-pagina',
      validation: (rule) =>
        rule
          .required()
          .custom(
            (value) =>
              !value ||
              PATH.test(value) ||
              'Begin met een /; alleen letters, cijfers en - _ . ~ % zijn toegestaan. Bijvoorbeeld /oude-pagina',
          ),
    }),
    defineField({
      name: 'destination',
      title: 'Naar',
      type: 'string',
      description: 'Een pad op deze site (/nieuwe-pagina) of een volledig adres (https://…).',
      validation: (rule) =>
        rule.required().custom((value, {document}) => {
          if (!value) return true
          if (!PATH.test(value) && !FULL_URL.test(value)) {
            return 'Gebruik een pad zoals /nieuwe-pagina of een volledig adres (https://…) zonder : ( ) { } * + erin.'
          }
          const source = document?.source
          return (
            typeof source !== 'string' ||
            withoutTrailingSlash(source) !== withoutTrailingSlash(value) ||
            'Een pagina kan niet naar zichzelf verwijzen.'
          )
        }),
    }),
    defineField({
      name: 'statusCode',
      title: 'Soort',
      type: 'number',
      description:
        'Browsers onthouden een permanente verwijzing. Kies tijdelijk als het oude adres kan terugkomen.',
      options: {
        list: [
          {title: '301 – Permanent (standaard)', value: 301},
          {title: '302 – Tijdelijk', value: 302},
          {title: '307 – Tijdelijk, behoudt de aanvraagmethode', value: 307},
          {title: '308 – Permanent, behoudt de aanvraagmethode', value: 308},
        ],
        layout: 'radio',
      },
      initialValue: 301,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {source: 'source', destination: 'destination', statusCode: 'statusCode'},
    prepare: ({source, destination, statusCode}) => ({
      title: source,
      subtitle: destination && `${statusCode ?? 301} → ${destination}`,
    }),
  },
})
