import {defineField, defineType} from 'sanity'

export const seoType = defineType({
  name: 'seo',
  title: 'Zoekmachines',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Titel in zoekresultaten',
      type: 'string',
      description: 'De bedrijfsnaam komt er vanzelf achter. Leeg = de paginatitel.',
      validation: (rule) => rule.max(65).warning('Wordt mogelijk afgekapt in zoekresultaten'),
    }),
    defineField({
      name: 'description',
      title: 'Omschrijving in zoekresultaten',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(160).warning('Wordt mogelijk afgekapt in zoekresultaten'),
    }),
    defineField({
      name: 'ogImage',
      title: 'Afbeelding bij delen',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.assetRequired(),
    }),
    defineField({
      name: 'noIndex',
      title: 'Verbergen voor zoekmachines',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
