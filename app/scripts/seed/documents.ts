/** Everything that is not a page: services, people, reviews, questions, forms and settings. */
import {FORM_TEXT_DEFAULTS} from '../../src/lib/form-fields'
import {SITE_DEFAULTS} from '../../src/lib/site'
import type {Builders, Fields} from './build'

const SERVICES = [
  ['Administratie', 'clipboard', 'administratie', 'Wij houden je administratie bij en up-to-date, zodat jij je uren in je bedrijf steekt in plaats van in je ordners.'],
  ['Belastingadvies', 'trend', 'belastingadvies', 'We kijken verder dan de aangifte. Welke mogelijkheden biedt de wet jou, en welke laat je nu liggen?'],
  ['Financiering', 'coin', 'financiering', 'Overnames, waarderingen en financieringsaanvragen. We hebben het vaker gedaan en weten waar banken op letten.'],
  ['Startersbegeleiding', 'bolt', 'startersbegeleiding', 'Net begonnen? We zetten samen je administratie op en zorgen dat je vanaf dag één aan de eisen voldoet.'],
  ['Vastgoedinvesteringen', 'house', 'vastgoed-investeringen', 'Fiscaal advies dat specifiek op vastgoed is toegesneden, van de eerste aankoop tot een groeiende portefeuille.'],
  ['Financiële dienstverlening', 'shield', 'financiele-dienstverlening', 'Overzicht kwijt, of twijfel je of alles goed geregeld is? We brengen het in kaart en vertellen je eerlijk waar je staat.'],
] as const

/** Question and answer; the pages refer to them by question. */
const FAQS: [string, string][] = [
  ['Kan ik midden in het jaar overstappen?', 'Ja. We vragen je dossier op bij je huidige kantoor en pakken het op vanaf het punt waar zij gebleven zijn. Je loopt geen aangiftetermijn mis.'],
  ['Zit ik na een kennismaking ergens aan vast?', 'Nee. Een kennismaking duurt een half uur en is vrijblijvend. Daarna krijg je een voorstel en beslis je zelf of je verder wilt.'],
  ['Wat neem ik mee naar een kennismaking?', 'Niets is verplicht. Handig zijn je laatste jaarrekening of aangifte, je meest recente btw-aangifte en een lijstje met vragen. Op de [contactpagina](contact) zie je hoe zo’n gesprek verloopt.'],
  ['Wat kost het om mijn administratie uit te besteden?', 'Dat hangt af van je omvang en van wat je zelf wilt blijven doen. We spreken altijd een vaste prijs per maand af, zodat je vooraf weet waar je aan toe bent. Na een kennismaking van een half uur kunnen we je een concreet bedrag noemen.'],
  ['Moet ik zelf software aanschaffen?', 'Nee. Je hoeft geen abonnement af te sluiten of bij te houden. Je levert je stukken aan op de manier die voor jou het makkelijkst werkt.'],
  ['Krijg ik een vast aanspreekpunt?', 'Ja. Je hebt een vaste contactpersoon die je dossier kent. Geen callcenter en geen wisselende gezichten.'],
  ['Hoe snel krijg ik antwoord op een vraag?', "In de regel binnen één werkdag. We zijn bereikbaar van maandag tot en met vrijdag van 08.00 tot 16.30, en 's avonds op afspraak."],
  ['Hoe vaak moet ik btw-aangifte doen?', 'De meeste ondernemers doen dat per kwartaal. Soms is het per maand of per jaar. Bij een kwartaalaangifte moeten je aangifte en je betaling uiterlijk op de laatste dag van de maand na het kwartaal binnen zijn.'],
  ['Hoe lang moet ik mijn administratie bewaren?', 'In de meeste gevallen zeven jaar. Voor gegevens over onroerende zaken geldt tien jaar. De termijn begint pas te lopen als een stuk niet meer actueel is, dus bij een contract nadat het is afgelopen.'],
  // The soft hyphens let the long word break on a phone.
  ['Wat is de kleine\u00adondernemers\u00adregeling?', 'Blijft je omzet onder de € 20.000 per kalenderjaar, dan kun je je aanmelden voor de KOR. Je rekent dan geen btw aan je klanten en doet geen btw-aangifte. Je kunt de btw over je eigen inkopen dan ook niet aftrekken. Of dat gunstig is, hangt af van je kosten en je klanten.'],
  ['Welke kosten mag ik op de zaak zetten?', 'Kosten die je voor je bedrijf maakt, zijn in principe aftrekbaar. Voor sommige kosten gelden aparte regels, zoals voor eten en drinken of een auto die je ook privé gebruikt. Twijfel je? Bewaar de bon en leg het aan ons voor.'],
  ['Wanneer moet ik aangifte doen?', 'Vanaf 1 maart kun je aangifte doen over het jaar ervoor. Meestal moet die voor 1 mei binnen zijn. Kijk voor de zekerheid op je aangiftebrief. Lees ook [wanneer uitbesteden verstandig is](aangifte-inkomstenbelasting).'],
  ['Ik red het niet voor 1 mei. Wat nu?', 'Vraag dan voor 1 mei uitstel aan bij de Belastingdienst. Doe je te laat aangifte zonder uitstel, dan kun je belastingrente of een boete krijgen. Bel ons op tijd, dan kijken we met je mee.'],
  ['Heb ik mijn DigiD nodig als jullie de aangifte doen?', 'Nee, die heb je niet nodig als wij je aangifte verzorgen.'],
  ['Werken jullie ook voor particulieren?', 'Ja. Voor je aangifte inkomstenbelasting of bij financiële vragen kun je ook bij ons terecht, ook als je geen onderneming hebt.'],
  ['Welke rechtsvorm past bij mij?', 'Dat hangt af van je plannen, je risico’s en wat je verwacht te verdienen. Bij een eenmanszaak ben je bijvoorbeeld met je privévermogen aansprakelijk voor schulden van de zaak, bij een bv in principe niet. We zetten de verschillen graag met je op een rij.'],
  ['Vanaf wanneer moet ik een administratie bijhouden?', 'Begin op de dag dat je je eerste kosten maakt. Ook uitgaven van vóór je inschrijving bij de Kamer van Koophandel kunnen vaak meetellen, dus bewaar die bonnen. Bij [startersbegeleiding](startersbegeleiding) zetten we het samen met je op.'],
]

const field = (type: string, name: string, label: string, extra: Fields = {}) => ({
  _type: 'formField',
  type,
  name,
  label,
  width: 'full',
  isRequired: true,
  ...extra,
})

const NAME = field('text', 'naam', 'Naam')
const EMAIL = field('email', 'email', 'E-mailadres')
const PHONE = field('tel', 'tel', 'Telefoonnummer')
const SUBJECT = field('select', 'onderwerp', 'Waar gaat het over?', {
  selectOptions: [
    'Administratie uitbesteden',
    'Belastingadvies',
    'Ik start een bedrijf',
    'Financiering of overname',
    'Vastgoed',
    'Iets anders',
  ],
})
const MESSAGE = field('textarea', 'bericht', 'Je vraag', {isRequired: false})

export function documents({ref, link, cta, text}: Builders): Fields[] {
  const form = (fields: Fields[]) => ({
    _type: 'form',
    title: 'Plan een kennismaking',
    showTitle: true,
    intro: 'We bellen je binnen één werkdag terug.',
    mode: 'simple',
    fields,
    submitButtonText: 'Verstuur',
    redirectAfterSubmit: true,
    redirectLink: link('bedankt'),
    sendCopyToSubmitter: false,
  })

  return [
    ...SERVICES.map(([title, icon, page, teaser]) => ({
      _type: 'service',
      title,
      icon,
      teaser,
      page: ref('page', page),
    })),
    {
      _type: 'person',
      name: 'Silke Uijtdehaag',
      role: 'Administratie en klantcontact',
      body: 'Zorgt dat je boekhouding klopt en bijblijft. Bel Silke met vragen over facturen, btw of salarissen.',
    },
    {
      _type: 'person',
      name: 'Marina van den Maagdenberg',
      role: 'Belasting en advies',
      body: 'Denkt mee over wat er fiscaal en financieel kan. Bel Marina over je aangifte, een investering of een volgende stap.',
    },
    {
      _type: 'review',
      quote: 'Super team, ze denken met je mee en staan altijd voor je klaar.',
      author: 'Abbas Hoteit',
      stars: 5,
    },
    {
      _type: 'review',
      quote:
        'Een fijn boekhoudkantoor. Goede communicatie en klant gericht. Denken graag mee en helpen je echt daar waar nodig. Goede adviezen.',
      author: 'Dennis Crusio',
      source: 'Review op Google',
    },
    {
      _type: 'review',
      quote: 'Goed luisterend, empathisch vermogen en bereidwillig.',
      author: 'Monk Peters',
      source: 'Review op Trustoo',
    },
    ...FAQS.map(([title, answer]) => ({_type: 'faq', title, answer: text(answer)})),
    form([NAME, PHONE, SUBJECT]),
    form([NAME, EMAIL, PHONE, SUBJECT, MESSAGE]),
    {
      _id: 'siteInformation',
      _type: 'siteInformation',
      ...SITE_DEFAULTS,
      socialLinks: [
        {
          platform: 'Facebook',
          url: 'https://www.facebook.com/VanDenMaagdenbergAdviesEnAdministratie/',
        },
      ],
    },
    {
      _id: 'navigation',
      _type: 'navigation',
      services: SERVICES.map(([title]) => ref('service', title)),
      links: [cta('Over ons', 'over-ons'), cta('Vragen', 'vragen')],
      cta: cta('Plan een kennismaking', 'contact'),
    },
    {
      _id: 'footer',
      _type: 'footer',
      links: [
        cta('Diensten', 'home#diensten'),
        cta('Over ons', 'over-ons'),
        cta('Vragen', 'vragen'),
        cta('Contact', 'contact'),
        cta('Facebook', 'https://www.facebook.com/VanDenMaagdenbergAdviesEnAdministratie/'),
      ],
      copyright: '© {{year}} Van den Maagdenberg Administratie en Advies V.O.F., Roosendaal',
    },
    {
      _id: 'formGeneralSettings',
      _type: 'formGeneralSettings',
      adminEmail: SITE_DEFAULTS.email,
      fromName: SITE_DEFAULTS.name,
      confirmationSubject: 'Nieuw bericht via de website',
      confirmationMessage: 'Er is een nieuw bericht binnengekomen via de website.',
      primaryColor: '#112370',
      textColor: '#0c1a52',
      captchaProvider: 'none',
      formText: {...FORM_TEXT_DEFAULTS},
    },
  ]
}
