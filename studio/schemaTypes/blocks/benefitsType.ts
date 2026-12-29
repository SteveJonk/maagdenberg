import {BulbOutlineIcon} from '@sanity/icons/BulbOutline'
import {defineType} from 'sanity'
import {blockPreview, requiredImage, requiredString, titleBodyItems} from '../objects/fields'

export const benefitsType = defineType({
  name: 'benefits',
  title: 'Voordelen',
  type: 'object',
  icon: BulbOutlineIcon,
  fields: [
    requiredString('eyebrow', 'Label boven de titel'),
    requiredString('title', 'Titel'),
    titleBodyItems('Voordelen'),
    requiredImage,
  ],
  preview: blockPreview('Voordelen', 'image'),
})
