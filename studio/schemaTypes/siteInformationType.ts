import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * Who the site belongs to: the details that appear in the header, the footer
 * and the structured data.
 *
 * A singleton — one document with a fixed `_id`, edited from the studio's top
 * menu. The defaults in the app's `src/lib/site.ts` are what the front end
 * falls back to when a field here is empty.
 */
export const siteInformationType = defineType({
  name: 'siteInformation',
  title: 'Bedrijfsgegevens',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'identity', title: 'Bedrijf', default: true},
    {name: 'contact', title: 'Contact'},
    {name: 'elsewhere', title: 'Sociale media'},
    {name: 'interface', title: 'Vaste teksten'},
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Naam',
      type: 'string',
      group: 'identity',
      description: 'Staat achter elke paginatitel en in de gegevens voor zoekmachines.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Omschrijving',
      type: 'text',
      rows: 3,
      group: 'identity',
      description: "Voor zoekmachines, bij pagina's zonder eigen omschrijving.",
    }),
    defineField({
      name: 'logo',
      title: 'Logo voor zoekmachines',
      type: 'image',
      group: 'identity',
      description: 'Alleen voor zoekmachines. Het logo op de site zelf staat in de code.',
      validation: (rule) => rule.assetRequired(),
    }),
    defineField({
      name: 'language',
      title: 'Taalcode',
      type: 'string',
      group: 'identity',
      initialValue: 'nl',
      description: 'Bijvoorbeeld nl of nl-NL.',
    }),
    defineField({name: 'phone', title: 'Telefoonnummer', type: 'string', group: 'contact'}),
    defineField({name: 'email', title: 'E-mailadres', type: 'string', group: 'contact'}),
    defineField({
      name: 'openingHours',
      title: 'Openingstijden',
      type: 'string',
      group: 'contact',
      description: 'Bijvoorbeeld: Ma t/m vr, 08.00 tot 16.30',
    }),
    defineField({
      name: 'openingNote',
      title: 'Toelichting bij de openingstijden',
      type: 'string',
      group: 'contact',
      description: "Bijvoorbeeld: 's Avonds op afspraak",
    }),
    defineField({
      name: 'address',
      title: 'Adres',
      type: 'array',
      group: 'contact',
      of: [defineArrayMember({type: 'string'})],
      description: 'Eén regel per rij. De laatste regel is postcode en plaats.',
    }),
    defineField({
      name: 'addressCountry',
      title: 'Landcode',
      type: 'string',
      group: 'contact',
      initialValue: 'NL',
      description: 'Bijvoorbeeld NL. Alleen voor zoekmachines.',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Profielen',
      type: 'array',
      group: 'elsewhere',
      description:
        'Vertelt zoekmachines dat deze profielen van hetzelfde bedrijf zijn. Het Facebook-adres staat ook bij de contactmogelijkheden.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({
              name: 'platform',
              title: 'Naam',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'Adres',
              type: 'url',
              validation: (rule) => rule.required().uri({scheme: ['http', 'https']}),
            }),
          ],
          preview: {
            select: {title: 'platform', subtitle: 'url'},
          },
        }),
      ],
    }),
    defineField({
      name: 'interfaceText',
      title: 'Vaste teksten',
      type: 'object',
      group: 'interface',
      description: 'Leeg = de standaardtekst.',
      fields: [
        defineField({name: 'menuLabel', title: 'Kop van het mobiele menu', type: 'string'}),
        defineField({
          name: 'notFoundMetaTitle',
          title: 'Pagina niet gevonden: titel in het tabblad',
          type: 'string',
        }),
        defineField({
          name: 'notFoundEyebrow',
          title: 'Pagina niet gevonden: label',
          type: 'string',
        }),
        defineField({name: 'notFoundTitle', title: 'Pagina niet gevonden: titel', type: 'string'}),
        defineField({
          name: 'notFoundBody',
          title: 'Pagina niet gevonden: tekst',
          type: 'text',
          rows: 3,
        }),
        defineField({
          name: 'notFoundButtonLabel',
          title: 'Pagina niet gevonden: knop',
          type: 'string',
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'name'},
    prepare({title}) {
      return {title: 'Bedrijfsgegevens', subtitle: title}
    },
  },
})
