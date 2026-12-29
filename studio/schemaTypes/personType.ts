import {UserIcon} from '@sanity/icons/User'
import {defineType} from 'sanity'
import {requiredString, requiredText} from './objects/fields'

export const personType = defineType({
  name: 'person',
  title: 'Medewerker',
  type: 'document',
  icon: UserIcon,
  fields: [
    requiredString('name', 'Naam'),
    requiredString('role', 'Functie'),
    requiredText('body', 'Waarvoor bel je deze persoon?'),
  ],
  preview: {select: {title: 'name', subtitle: 'role'}},
})
