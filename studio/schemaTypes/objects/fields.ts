import {defineArrayMember, defineField} from 'sanity'

/** Field shapes that most blocks share, so each block file only lists what it contains. */

export const requiredString = (name: string, title: string, description?: string) =>
  defineField({name, title, description, type: 'string', validation: (rule) => rule.required()})

export const requiredText = (name: string, title: string, rows = 3, description?: string) =>
  defineField({name, title, description, type: 'text', rows, validation: (rule) => rule.required()})

export const requiredRichText = (name: string, title: string, description?: string) =>
  defineField({name, title, description, type: 'richText', validation: (rule) => rule.required()})

const altField = defineField({
  name: 'alt',
  title: 'Alternatieve tekst',
  type: 'string',
  description: 'Wat er op de foto te zien is, voor schermlezers en zoekmachines.',
  validation: (rule) => rule.required(),
})

export const requiredImage = defineField({
  name: 'image',
  title: 'Foto',
  type: 'image',
  options: {hotspot: true},
  fields: [altField],
  validation: (rule) => rule.required().assetRequired(),
})

export const optionalImage = (description: string) =>
  defineField({
    name: 'image',
    title: 'Foto',
    description,
    type: 'image',
    options: {hotspot: true},
    fields: [altField],
    validation: (rule) => rule.assetRequired(),
  })

/** A list of title + text, the most common repeating shape in the design. */
export const titleBodyItems = (title: string) =>
  defineField({
    name: 'items',
    title,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'object',
        fields: [requiredString('title', 'Titel'), requiredText('body', 'Tekst')],
        preview: {select: {title: 'title', subtitle: 'body'}},
      }),
    ],
    validation: (rule) => rule.min(1).required(),
  })

/** Title of the block, its name underneath, and its photo when it has one. */
export const blockPreview = (blockName: string, media?: 'image') => ({
  select: {title: 'title', ...(media ? {media} : {})},
  prepare: ({title, media}: {title?: string; media?: never}) => ({
    title: title || blockName,
    subtitle: blockName,
    media,
  }),
})
