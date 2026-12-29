import {DocumentIcon} from '@sanity/icons/Document'
import {defineField, defineType} from 'sanity'
import {requiredString} from './objects/fields'

const publishedId = (id = '') => id.replace(/^drafts\./, '')

export const pageType = defineType({
  name: 'page',
  title: 'Pagina',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'content', title: 'Inhoud', default: true},
    {name: 'seo', title: 'Zoekmachines'},
  ],
  fields: [
    {...requiredString('title', 'Titel', 'Ook de naam in het kruimelpad.'), group: 'content'},
    defineField({
      name: 'slug',
      title: 'Adres',
      type: 'slug',
      group: 'content',
      description: 'Het deel achter de domeinnaam. "home" is de homepage.',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'parent',
      title: 'Valt onder',
      type: 'reference',
      to: [{type: 'page'}],
      group: 'content',
      description:
        'Alleen voor het kruimelpad. Leeg laten bij een dienst: die staat vanzelf onder Diensten.',
      options: {
        filter: ({document}) => ({
          filter: '_id != $id',
          params: {id: publishedId(document._id)},
        }),
      },
      validation: (rule) =>
        rule.custom((value, {document}) =>
          value?._ref && value._ref === publishedId(document?._id)
            ? 'Een pagina kan niet onder zichzelf vallen.'
            : true,
        ),
    }),
    defineField({name: 'content', title: 'Blokken', type: 'pageBuilder', group: 'content'}),
    defineField({name: 'seo', title: 'Zoekmachines', type: 'seo', group: 'seo'}),
  ],
  preview: {
    select: {title: 'title', slug: 'slug.current'},
    prepare: ({title, slug}) => ({title, subtitle: slug === 'home' ? '/' : `/${slug ?? ''}`}),
  },
})
