import {defineField} from 'sanity'

type LinkParent = {linkType?: string; section?: string; internalLink?: unknown} | undefined

/** What a link may start with; anything else (`javascript:`, a bare word) is a mistake. */
const HREF = /^(https?:\/\/|\/|tel:|mailto:)/

/** Shared internal/external link fields for `link`, `cta`, menu items and links in text. */
export const linkFields = [
  defineField({
    name: 'linkType',
    title: 'Soort link',
    type: 'string',
    options: {
      list: [
        {title: 'Pagina op deze site', value: 'internal'},
        {title: 'Ander adres', value: 'external'},
      ],
      layout: 'radio',
      direction: 'horizontal',
    },
    initialValue: 'internal',
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: 'internalLink',
    title: 'Pagina',
    type: 'reference',
    to: [{type: 'page'}],
    description: 'Leeg laten mag als je hieronder een onderdeel van dezelfde pagina kiest.',
    hidden: ({parent}) => parent?.linkType !== 'internal',
    validation: (rule) =>
      rule.custom((value, context) => {
        const parent = context.parent as LinkParent
        return parent?.linkType !== 'internal' || value || parent.section
          ? true
          : 'Kies een pagina of een onderdeel.'
      }),
  }),
  defineField({
    name: 'section',
    title: 'Onderdeel van de pagina',
    type: 'string',
    description:
      'Springt naar dit onderdeel. Zonder pagina erbij: het onderdeel op de pagina waar de link staat.',
    options: {
      list: [
        {title: 'Contactformulier', value: 'contact'},
        {title: 'Diensten', value: 'diensten'},
      ],
      layout: 'radio',
      direction: 'horizontal',
    },
    hidden: ({parent}) => parent?.linkType !== 'internal',
  }),
  defineField({
    name: 'href',
    title: 'Adres',
    type: 'string',
    description: 'Volledig adres (https://…), tel: of mailto:',
    hidden: ({parent}) => parent?.linkType !== 'external',
    validation: (rule) =>
      rule.custom((value, context) => {
        if ((context.parent as LinkParent)?.linkType !== 'external') return true
        if (!value?.trim()) return 'Vul een adres in.'
        return HREF.test(value.trim()) || 'Begin met https://, tel: of mailto:'
      }),
  }),
]

/** Preview for a labelled link in a menu. */
export const linkPreview = {
  select: {
    title: 'label',
    linkType: 'linkType',
    href: 'href',
    page: 'internalLink.title',
    section: 'section',
  },
  prepare: ({title, linkType, href, page, section}: Record<string, string | undefined>) => ({
    title: title || 'Link',
    subtitle:
      linkType === 'internal'
        ? [page, section].filter(Boolean).join(' → ') || 'Pagina op deze site'
        : href || 'Ander adres',
  }),
}
