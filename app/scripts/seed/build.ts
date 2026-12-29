/**
 * Small builders for the seed content. They only describe content: ids are
 * looked up through `Refs`, and nothing here talks to Sanity.
 */
import {randomBytes} from 'node:crypto'

/** Looks up (or makes up) the id of a document or image by its name. */
export type Refs = (type: string, name: string) => string

export type Fields = Record<string, unknown>

const reference = (_ref: string) => ({_type: 'reference', _ref})

/** Every object in an array needs a unique `_key`; this adds the missing ones. */
export function withKeys<T>(value: T, inArray = false): T {
  if (Array.isArray(value)) return value.map((item) => withKeys(item, true)) as T
  if (!value || typeof value !== 'object') return value
  const entries = Object.entries(value).map(([name, item]) => [name, withKeys(item)])
  const object = Object.fromEntries(entries)
  return inArray && !object._key ? {_key: randomBytes(6).toString('hex'), ...object} : object
}

export function builders(refs: Refs) {
  /** `slug`, `slug#section`, `#section`, or a full address. */
  function link(to: string): Fields {
    if (/^(https?:|tel:|mailto:)/.test(to)) return {linkType: 'external', href: to}
    const [slug, section] = to.split('#')
    return {
      linkType: 'internal',
      ...(slug ? {internalLink: reference(refs('page', slug))} : {}),
      ...(section ? {section} : {}),
    }
  }

  return {
    ref: (type: string, name: string) => reference(refs(type, name)),
    link: (to: string) => ({_type: 'link', ...link(to)}),
    cta: (label: string, to: string) => ({_type: 'cta', label, ...link(to)}),
    photo: (name: string, alt: string) => ({
      _type: 'image',
      asset: reference(refs('image', `${name}.jpg`)),
      alt,
    }),
    /** One string per paragraph; `[text](slug)` becomes a link. */
    text: (...paragraphs: string[]) =>
      paragraphs.map((paragraph) => {
        const markDefs: Fields[] = []
        const parts = paragraph.split(/\[([^\]]+)\]\(([^)]+)\)/)
        const children: Fields[] = []
        for (let i = 0; i < parts.length; i += 3) {
          if (parts[i]) children.push({_type: 'span', text: parts[i], marks: []})
          if (parts[i + 1]) {
            const _key = `link${markDefs.length}`
            markDefs.push({_key, _type: 'link', ...link(parts[i + 2])})
            children.push({_type: 'span', text: parts[i + 1], marks: [_key]})
          }
        }
        return {_type: 'block', style: 'normal', markDefs, children}
      }),
  }
}

export type Builders = ReturnType<typeof builders>
