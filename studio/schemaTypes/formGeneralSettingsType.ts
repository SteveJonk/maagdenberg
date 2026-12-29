import {CogIcon} from '@sanity/icons/Cog'
import {defineField, defineType} from 'sanity'
import {MailTest} from '../tools/MailTest'

/**
 * Mail and spam settings shared by every `form`. A singleton.
 *
 * NO SECRETS HERE. Anyone who knows the project id can read this dataset, so
 * API keys, the SMTP login and the spam check's secret key exist only in the
 * app environment: see `app/src/lib/mail.ts` and `app/.env.example`.
 */
type CaptchaProvider = 'none' | 'recaptcha' | 'turnstile'

/** Mirrors the GROQ fallback in the app's queries.ts. */
function captchaOf(document?: Record<string, unknown>) {
  return (document?.captchaProvider ??
    (document?.recaptchaEnabled ? 'recaptcha' : 'none')) as CaptchaProvider
}

/** The public half of one provider's keys. The secret half is an environment variable. */
function siteKeyField(provider: CaptchaProvider, label: string) {
  return defineField({
    name: `${provider}SiteKey`,
    title: `${label}: site key`,
    type: 'string',
    group: 'spam',
    description: `Openbaar. De geheime sleutel hoort in ${provider.toUpperCase()}_SECRET_KEY op de server.`,
    hidden: ({document}) => captchaOf(document) !== provider,
    validation: (rule) =>
      rule.custom((field, context) =>
        captchaOf(context.document) === provider && !field
          ? `Vul de site key in om ${label} te gebruiken.`
          : true,
      ),
  })
}

export const formGeneralSettingsType = defineType({
  name: 'formGeneralSettings',
  title: 'Formulierinstellingen',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'mail', title: 'E-mail', default: true},
    {name: 'branding', title: 'Vormgeving e-mail'},
    {name: 'spam', title: 'Spam'},
    {name: 'text', title: 'Vaste teksten'},
  ],
  fields: [
    defineField({
      name: 'adminEmail',
      title: 'Ontvanger',
      type: 'string',
      group: 'mail',
      description:
        'Waar formulieren naartoe gaan. Een formulier met eigen ontvangers gaat voor. Dit adres is openbaar op te vragen; zet een privé-adres in CONTACT_ADMIN_EMAIL op de server.',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'fromEmail',
      title: 'Afzender: adres',
      type: 'string',
      group: 'mail',
      description:
        'Moet bij de mailprovider bekend zijn, anders wordt de mail geweigerd. Leeg = het adres van de ontvanger.',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'fromName',
      title: 'Afzender: naam',
      type: 'string',
      group: 'mail',
    }),
    defineField({
      name: 'confirmationSubject',
      title: 'Onderwerp',
      type: 'string',
      group: 'mail',
      description: 'Van de mail aan de ontvangers. Een formulier kan een eigen onderwerp hebben.',
      initialValue: 'Nieuw bericht via de website',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'confirmationMessage',
      title: 'Bericht',
      type: 'text',
      rows: 4,
      group: 'mail',
      description: 'Inleiding boven de antwoorden. Een formulier kan een eigen bericht hebben.',
      initialValue: 'Er is een nieuw bericht binnengekomen via de website.',
    }),
    defineField({
      name: 'mailProvider',
      title: 'Mail provider',
      type: 'string',
      group: 'mail',
      description:
        'De inloggegevens staan op de server, niet hier. MAIL_PROVIDER op de server gaat voor deze keuze.',
      options: {
        list: [
          {title: 'Mailjet', value: 'mailjet'},
          {title: 'Resend', value: 'resend'},
          {title: 'SMTP (eigen mailserver)', value: 'smtp'},
        ],
        layout: 'radio',
      },
      initialValue: 'mailjet',
    }),
    defineField({
      name: 'smtpHost',
      title: 'SMTP-server',
      type: 'string',
      group: 'mail',
      description: 'Bijvoorbeeld smtp.office365.com. SMTP_HOST op de server gaat voor.',
      hidden: ({document}) => document?.mailProvider !== 'smtp',
      validation: (rule) =>
        rule.custom((field, context) =>
          context.document?.mailProvider === 'smtp' && !field
            ? 'Vul de SMTP-server in om via SMTP te versturen.'
            : true,
        ),
    }),
    defineField({
      name: 'smtpSecurity',
      title: 'Versleuteling',
      type: 'string',
      group: 'mail',
      description: 'Vraag dit na bij de mailhost. STARTTLS op poort 587 komt het meest voor.',
      options: {
        list: [
          {title: 'STARTTLS (meestal poort 587)', value: 'starttls'},
          {title: 'SSL/TLS (meestal poort 465)', value: 'ssl'},
          {title: 'Geen (poort 25, niet aan te raden)', value: 'none'},
        ],
        layout: 'radio',
      },
      initialValue: 'starttls',
      hidden: ({document}) => document?.mailProvider !== 'smtp',
    }),
    defineField({
      name: 'smtpPort',
      title: 'Poort',
      type: 'number',
      group: 'mail',
      description: 'Leeg = de gebruikelijke poort bij de gekozen versleuteling.',
      hidden: ({document}) => document?.mailProvider !== 'smtp',
      validation: (rule) => rule.integer().min(1).max(65535),
    }),
    defineField({
      name: 'mailTest',
      title: 'Testmail',
      type: 'string',
      group: 'mail',
      // Not data: a panel with the "Send test mail" button. Nothing is ever
      // written to this field.
      components: {field: MailTest},
    }),
    defineField({
      // Not called `logo`: that field name also exists on siteInformation, and
      // queries that fetch singletons by _id would grow an extra branch.
      name: 'mailLogo',
      title: 'Logo in de e-mail',
      type: 'image',
      group: 'branding',
      description: 'Staat boven elke formuliermail. Leeg = alleen de naam van de afzender.',
      validation: (rule) => rule.assetRequired(),
    }),
    defineField({
      name: 'primaryColor',
      title: 'Accentkleur',
      type: 'string',
      group: 'branding',
      description: 'Kleurcode, bijvoorbeeld #112370. Voor de balk en de accenten.',
      initialValue: '#0f172a',
      validation: (rule) => rule.regex(/^#[0-9a-fA-F]{6}$/, {name: 'kleurcode'}),
    }),
    defineField({
      name: 'textColor',
      title: 'Tekstkleur',
      type: 'string',
      group: 'branding',
      description: 'Kleurcode, bijvoorbeeld #0c1a52.',
      initialValue: '#0f172a',
      validation: (rule) => rule.regex(/^#[0-9a-fA-F]{6}$/, {name: 'kleurcode'}),
    }),
    defineField({
      name: 'captchaProvider',
      title: 'Spamcontrole',
      type: 'string',
      group: 'spam',
      description: 'Staat boven de knop Versturen van elk formulier.',
      options: {
        list: [
          {title: 'Uit', value: 'none'},
          {title: 'Google reCAPTCHA v2 ("Ik ben geen robot")', value: 'recaptcha'},
          {title: 'Cloudflare Turnstile', value: 'turnstile'},
        ],
        layout: 'radio',
      },
      initialValue: 'none',
    }),
    defineField({
      // Replaced by `captchaProvider`; still read while that is unset, so an
      // older document that had reCAPTCHA on keeps it.
      name: 'recaptchaEnabled',
      type: 'boolean',
      group: 'spam',
      hidden: true,
    }),
    siteKeyField('recaptcha', 'reCAPTCHA'),
    siteKeyField('turnstile', 'Turnstile'),
    defineField({
      name: 'formText',
      title: 'Vaste teksten',
      type: 'object',
      group: 'text',
      description:
        'Gelden voor elk formulier. Woorden tussen {{accolades}} worden vanzelf ingevuld. Leeg = de standaardtekst.',
      fields: [
        defineField({
          name: 'submitButtonText',
          title: 'Knop Versturen',
          type: 'string',
          description: 'Voor formulieren zonder eigen knoptekst.',
        }),
        defineField({
          name: 'nextButtonText',
          title: 'Knop Volgende',
          type: 'string',
          description: 'Voor formulieren zonder eigen knoptekst.',
        }),
        defineField({
          name: 'backButtonText',
          title: 'Knop Terug',
          type: 'string',
          description: 'Voor formulieren zonder eigen knoptekst.',
        }),
        defineField({name: 'sendingText', title: 'Knop tijdens het versturen', type: 'string'}),
        defineField({
          name: 'stepCounter',
          title: 'Stappenteller',
          type: 'string',
          description: '{{step}} is de huidige stap, {{total}} het aantal stappen.',
        }),
        defineField({name: 'recaptchaPrompt', title: 'Spamcontrole niet ingevuld', type: 'string'}),
        defineField({name: 'recaptchaFailed', title: 'Spamcontrole mislukt', type: 'string'}),
        defineField({name: 'sendFailed', title: 'Versturen mislukt', type: 'string'}),
        defineField({
          name: 'requiredField',
          title: 'Verplicht veld leeg',
          type: 'string',
          description: '{{label}} is de naam van het veld.',
        }),
        defineField({
          name: 'invalidEmail',
          title: 'E-mailadres klopt niet',
          type: 'string',
          description: '{{label}} is de naam van het veld.',
        }),
        defineField({
          name: 'fileTooLarge',
          title: 'Bestand te groot',
          type: 'string',
          description: '{{file}} is de bestandsnaam. De grens is 5 MB.',
        }),
        defineField({name: 'emptyForm', title: 'Leeg formulier verstuurd', type: 'string'}),
        defineField({
          name: 'optionalField',
          title: 'Achter een veld dat niet verplicht is',
          type: 'string',
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Formulierinstellingen'}
    },
  },
})
