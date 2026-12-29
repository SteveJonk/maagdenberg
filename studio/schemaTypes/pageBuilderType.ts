import {defineArrayMember, defineType} from 'sanity'

/** The blocks an editor can add, as grouped in the "Add item" menu. */
const GROUPS = [
  {name: 'openers', title: 'Opening', of: ['hero', 'pageHero', 'confirmation']},
  {
    name: 'company',
    title: 'Diensten en bedrijf',
    of: ['keyFacts', 'services', 'serviceLinks', 'audience', 'team', 'benefits', 'reviews'],
  },
  {
    name: 'text',
    title: 'Tekst',
    of: ['mediaText', 'textWithList', 'topics', 'statement', 'highlight', 'infoPanel'],
  },
  {
    name: 'answers',
    title: 'Stappen en antwoorden',
    of: ['steps', 'switching', 'faqs', 'faqTopics', 'glossary', 'fiscalCalendar'],
  },
  {name: 'contact', title: 'Contact', of: ['contactForm', 'contactOptions', 'ctaBand']},
]

export const pageBuilderType = defineType({
  name: 'pageBuilder',
  title: 'Inhoud',
  type: 'array',
  of: GROUPS.flatMap((group) => group.of).map((type) => defineArrayMember({type})),
  options: {
    insertMenu: {filter: true, groups: GROUPS},
  },
})
