import { defineQuery } from 'next-sanity';

/**
 * A link, cta or menu item. The slug of the referenced page comes along, so
 * `resolveHref` in `src/lib/links.ts` can turn any of them into an href.
 */
const linkFields = /* groq */ `
  linkType,
  href,
  section,
  internalLink->{"slug": slug.current}
`;
const cta = /* groq */ `{label, ${linkFields}}`;

/** Paragraphs, with the links in them resolved. */
const richText = /* groq */ `[]{
  ...,
  markDefs[]{_key, _type, ${linkFields}}
}`;

const image = /* groq */ `{asset, crop, hotspot, alt}`;
const titleBodyItems = /* groq */ `items[]{_key, title, body}`;
const faq = /* groq */ `{_id, title, answer${richText}}`;

/**
 * Which spam check Formulierinstellingen picked. Older documents only have the
 * `recaptchaEnabled` switch; they keep reCAPTCHA until a provider is chosen.
 */
const captchaProvider = /* groq */ `"captchaProvider": coalesce(captchaProvider, select(recaptchaEnabled => "recaptcha", "none"))`;

/**
 * The services from Navigatie: the one place that decides which and in what
 * order. One without a page has nowhere to link to and is left out.
 */
const services = /* groq */ `services[defined(@->title) && defined(@->page->slug.current)]->{_id, title, icon, teaser, "slug": page->slug.current}`;

/**
 * Everything the renderer needs to draw a form. `fields[]` and `steps[]` hold
 * flat objects without references, so only the redirect link needs expanding.
 */
const formProjection = /* groq */ `{
  _id,
  title,
  showTitle,
  intro,
  mode,
  fields[],
  steps[]{title, fields[]},
  submitButtonText,
  nextButtonText,
  backButtonText,
  successTitle,
  successBody,
  redirectAfterSubmit,
  redirectLink{${linkFields}}
}`;

// ---------------------------------------------------------------------------
// Page builder: one fragment per block. A new block needs one here and one line
// in `blocks` below.
// ---------------------------------------------------------------------------

const heroBlock = /* groq */ `_type == "hero" => {
  eyebrow, title, titleHighlight, lead, note, badgeTitle, badgeText,
  primaryCta${cta},
  secondaryCta${cta},
  image${image}
}`;
const pageHeroBlock = /* groq */ `_type == "pageHero" => {
  title, visual,
  lead${richText},
  primaryCta${cta},
  secondaryCta${cta},
  image${image}
}`;
const confirmationBlock = /* groq */ `_type == "confirmation" => {title, body, cta${cta}}`;
const keyFactsBlock = /* groq */ `_type == "keyFacts" => {items[]{_key, value, label}}`;
const servicesBlock = /* groq */ `_type == "services" => {
  eyebrow, title, lead,
  "services": *[_type == "navigation" && _id == "navigation"][0].${services}
}`;
const serviceLinksBlock = /* groq */ `_type == "serviceLinks" => {
  title,
  "services": *[_type == "navigation" && _id == "navigation"][0].${services}
}`;
const audienceBlock = /* groq */ `_type == "audience" => {eyebrow, title, ${titleBodyItems}}`;
const teamBlock = /* groq */ `_type == "team" => {
  eyebrow, title, body, quote,
  people[]->{_id, name, role, body},
  image${image}
}`;
const benefitsBlock = /* groq */ `_type == "benefits" => {eyebrow, title, ${titleBodyItems}, image${image}}`;
const reviewsBlock = /* groq */ `_type == "reviews" => {
  eyebrow, title,
  link${cta},
  reviews[]->{_id, quote, author, source, stars}
}`;
const mediaTextBlock = /* groq */ `_type == "mediaText" => {
  title, closing,
  body${richText},
  cta${cta},
  image${image}
}`;
const textWithListBlock = /* groq */ `_type == "textWithList" => {
  title, listType, listTitle,
  body${richText},
  items[]{_key, text, description${richText}}
}`;
const topicsBlock = /* groq */ `_type == "topics" => {title, lead, ${titleBodyItems}}`;
const statementBlock = /* groq */ `_type == "statement" => {title, body}`;
const highlightBlock = /* groq */ `_type == "highlight" => {title, intro, checks, keywords, closing}`;
const infoPanelBlock = /* groq */ `_type == "infoPanel" => {
  title, checks,
  body${richText},
  link${cta}
}`;
const stepsBlock = /* groq */ `_type == "steps" => {eyebrow, title, lead, ${titleBodyItems}, image${image}}`;
const switchingBlock = /* groq */ `_type == "switching" => {eyebrow, title, body, cta${cta}, ${titleBodyItems}}`;
const faqsBlock = /* groq */ `_type == "faqs" => {eyebrow, title, intro, link${cta}, faqs[]->${faq}}`;
const faqTopicsBlock = /* groq */ `_type == "faqTopics" => {topics[]{_key, title, faqs[]->${faq}}}`;
const glossaryBlock = /* groq */ `_type == "glossary" => {title, items[]{_key, term, meaning}}`;
const fiscalCalendarBlock = /* groq */ `_type == "fiscalCalendar" => {
  title, intro,
  deadlines[]{_key, date, topic, body}
}`;
/** The public half of the spam check rides along; its secret is an env variable. */
const contactFormBlock = /* groq */ `_type == "contactForm" => {
  title, body, subject,
  form->${formProjection},
  "settings": *[_type == "formGeneralSettings" && _id == "formGeneralSettings"][0]{
    ${captchaProvider},
    recaptchaSiteKey,
    turnstileSiteKey,
    formText
  }
}`;
const contactOptionsBlock = /* groq */ `_type == "contactOptions" => {title, items[]{_key, channel, body}}`;
const ctaBandBlock = /* groq */ `_type == "ctaBand" => {title, body, cta${cta}, image${image}}`;

/** One page and its blocks. Each block component gets exactly its own fragment. */
export const PAGE_QUERY = defineQuery(`
  *[_type == "page" && slug.current == $slug][0]{
    _id,
    _updatedAt,
    title,
    seo,
    parent->{title, "slug": slug.current},
    "isService": defined(*[_type == "service" && page._ref == ^._id][0]),
    content[]{
      _key,
      _type,
      ${heroBlock},
      ${pageHeroBlock},
      ${confirmationBlock},
      ${keyFactsBlock},
      ${servicesBlock},
      ${serviceLinksBlock},
      ${audienceBlock},
      ${teamBlock},
      ${benefitsBlock},
      ${reviewsBlock},
      ${mediaTextBlock},
      ${textWithListBlock},
      ${topicsBlock},
      ${statementBlock},
      ${highlightBlock},
      ${infoPanelBlock},
      ${stepsBlock},
      ${switchingBlock},
      ${faqsBlock},
      ${faqTopicsBlock},
      ${glossaryBlock},
      ${fiscalCalendarBlock},
      ${contactFormBlock},
      ${contactOptionsBlock},
      ${ctaBandBlock}
    }
  }
`);

/** Slugs of every page, for generateStaticParams and the sitemap. */
export const PAGE_SLUGS_QUERY = defineQuery(`
  *[_type == "page" && defined(slug.current)]{
    "slug": slug.current,
    "noIndex": seo.noIndex == true,
    _updatedAt
  }
`);

export const NAVIGATION_QUERY = defineQuery(`
  *[_type == "navigation" && _id == "navigation"][0]{
    ${services},
    links[]{_key, label, ${linkFields}},
    cta${cta}
  }
`);

/**
 * The site's own details — name, contact, language, social profiles — plus the
 * fixed copy in the header, footer and 404 page.
 *
 * Every field is optional in the studio; `resolveSiteInformation` in
 * `src/lib/site.ts` lays what comes back over the defaults, so an empty field
 * falls back rather than rendering blank.
 */
export const SITE_INFORMATION_QUERY = defineQuery(`
  *[_type == "siteInformation" && _id == "siteInformation"][0]{
    name,
    description,
    language,
    phone,
    email,
    address,
    addressCountry,
    openingHours,
    openingNote,
    // Only the URLs: they become sameAs in the structured data.
    "socialLinks": socialLinks[].url,
    "logoUrl": logo.asset->url,
    interfaceText
  }
`);

export const FOOTER_QUERY = defineQuery(`
  *[_type == "footer" && _id == "footer"][0]{
    links[]{_key, label, ${linkFields}},
    copyright
  }
`);

/**
 * What the submit route needs: the mail settings, plus a flat list of every
 * field the form declares — both modes collapse to the same shape here.
 *
 * This list is the server's allow-list. A key the browser posts that is not in
 * it never reaches the mail, so it has to stay in step with what the renderer
 * draws; `npm run check:form` asserts exactly that.
 */
export const FORM_QUERY = defineQuery(`
  *[_id == $formId && _type == "form"][0]{
    _id,
    title,
    mailRecipients,
    mailSubject,
    mailMessage,
    sendCopyToSubmitter,
    copySubject,
    copyMessage,
    "fields": select(
      mode == "steps" => steps[].fields[]{label, name, type, isRequired},
      fields[]{label, name, type, isRequired}
    )
  }
`);

/** Shared mail and spam settings. No secrets: those are environment variables. */
export const FORM_SETTINGS_QUERY = defineQuery(`
  *[_type == "formGeneralSettings" && _id == "formGeneralSettings"][0]{
    adminEmail,
    fromEmail,
    fromName,
    mailLogo,
    primaryColor,
    textColor,
    mailProvider,
    smtpHost,
    smtpPort,
    smtpSecurity,
    confirmationSubject,
    confirmationMessage,
    ${captchaProvider},
    formText
  }
`);

/** Redirects for `next.config.ts`. 301 unless the editor picked another type. */
export const REDIRECTS_QUERY = defineQuery(`
  *[_type == "redirect" && defined(source) && defined(destination)]{
    source,
    destination,
    "statusCode": coalesce(statusCode, 301)
  }
`);
