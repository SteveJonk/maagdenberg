import {UsersIcon} from '@sanity/icons/Users'
import {defineType} from 'sanity'
import {blockPreview, requiredString, titleBodyItems} from '../objects/fields'

export const audienceType = defineType({
  name: 'audience',
  title: 'Voor wie',
  type: 'object',
  icon: UsersIcon,
  fields: [
    requiredString('eyebrow', 'Label boven de titel'),
    requiredString('title', 'Titel'),
    titleBodyItems('Doelgroepen'),
  ],
  preview: blockPreview('Voor wie'),
})
