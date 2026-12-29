import {audienceType} from './blocks/audienceType'
import {benefitsType} from './blocks/benefitsType'
import {confirmationType} from './blocks/confirmationType'
import {contactFormType} from './blocks/contactFormType'
import {contactOptionsType} from './blocks/contactOptionsType'
import {ctaBandType} from './blocks/ctaBandType'
import {faqsType} from './blocks/faqsType'
import {faqTopicsType} from './blocks/faqTopicsType'
import {fiscalCalendarType} from './blocks/fiscalCalendarType'
import {glossaryType} from './blocks/glossaryType'
import {heroType} from './blocks/heroType'
import {highlightType} from './blocks/highlightType'
import {infoPanelType} from './blocks/infoPanelType'
import {keyFactsType} from './blocks/keyFactsType'
import {mediaTextType} from './blocks/mediaTextType'
import {pageHeroType} from './blocks/pageHeroType'
import {reviewsType} from './blocks/reviewsType'
import {serviceLinksType} from './blocks/serviceLinksType'
import {servicesType} from './blocks/servicesType'
import {statementType} from './blocks/statementType'
import {stepsType} from './blocks/stepsType'
import {switchingType} from './blocks/switchingType'
import {teamType} from './blocks/teamType'
import {textWithListType} from './blocks/textWithListType'
import {topicsType} from './blocks/topicsType'
import {faqType} from './faqType'
import {footerType} from './footerType'
import {formType} from './formType'
import {formGeneralSettingsType} from './formGeneralSettingsType'
import {navigationType} from './navigationType'
import {pageType} from './pageType'
import {personType} from './personType'
import {redirectType} from './redirectType'
import {reviewType} from './reviewType'
import {serviceType} from './serviceType'
import {siteInformationType} from './siteInformationType'
import {ctaType} from './objects/ctaType'
import {formFieldType} from './objects/formFieldType'
import {linkType} from './objects/linkType'
import {richTextType} from './objects/richTextType'
import {seoType} from './objects/seoType'
import {pageBuilderType} from './pageBuilderType'

/**
 * Every schema type the studio knows about.
 *
 * ADDING A BLOCK: create `blocks/<name>Type.ts`, add it to the Blocks list
 * below, and add its name to a group in `pageBuilderType.ts` so editors can
 * insert it. Then add its fragment to the app's `queries.ts`, run
 * `npm run typegen`, and add its component to `PageBuilder.tsx`.
 */
export const schemaTypes = [
  // Documents
  pageType,
  serviceType,
  personType,
  reviewType,
  faqType,
  formType,
  redirectType,
  navigationType,
  footerType,
  siteInformationType,
  formGeneralSettingsType,
  // Shared objects
  seoType,
  linkType,
  ctaType,
  richTextType,
  formFieldType,
  pageBuilderType,
  // Blocks
  audienceType,
  benefitsType,
  confirmationType,
  contactFormType,
  contactOptionsType,
  ctaBandType,
  faqsType,
  faqTopicsType,
  fiscalCalendarType,
  glossaryType,
  heroType,
  highlightType,
  infoPanelType,
  keyFactsType,
  mediaTextType,
  pageHeroType,
  reviewsType,
  serviceLinksType,
  servicesType,
  statementType,
  stepsType,
  switchingType,
  teamType,
  textWithListType,
  topicsType,
]
