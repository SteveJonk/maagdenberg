/** The twelve pages and their blocks, in the order of the approved design. */
import type {Builders, Fields} from './build'

const items = (list: [title: string, body: string][]) => list.map(([title, body]) => ({title, body}))
const listItems = (list: string[]) => list.map((text) => ({text}))

const NAME = 'Van den Maagdenberg Administratie en Advies'

export function pages({ref, cta, photo, text}: Builders): Fields[] {
  const intro = cta('Plan een kennismaking', '#contact')

  const page = (slug: string, title: string, seo: Fields, content: Fields[], extra: Fields = {}) => ({
    _type: 'page',
    title,
    slug: {_type: 'slug', current: slug},
    seo: {_type: 'seo', ...seo},
    content,
    ...extra,
  })

  const contactForm = (title: string, body: string, subject?: string, form = '3 velden') => ({
    _type: 'contactForm',
    title,
    body,
    form: ref('form', form),
    ...(subject ? {subject} : {}),
  })

  const team = (image: Fields) => ({
    _type: 'team',
    eyebrow: 'Silke en Marina',
    title: 'Twee vaste gezichten achter je cijfers',
    body: 'Silke houdt de dagelijkse administratie op koers, Marina kijkt mee naar belastingen en de grotere beslissingen. Ze overleggen kort en direct, dus jij hoeft je verhaal maar één keer te vertellen.',
    people: [ref('person', 'Silke Uijtdehaag'), ref('person', 'Marina van den Maagdenberg')],
    quote:
      'Administratie uit handen geven doe je pas als het klikt. Daarom stellen we onszelf liever eerst even voor.',
    image,
  })

  const serviceLinks = (title = 'Onze andere diensten') => ({_type: 'serviceLinks', title})
  const faqs = (...titles: string[]) => titles.map((title) => ref('faq', title))

  return [
    page('home', 'Home', {}, [
      {
        _type: 'hero',
        eyebrow: 'Al jaren het vertrouwde kantoor van Roosendaal',
        title: 'Jij onderneemt.\nWij regelen',
        titleHighlight: 'de rest.',
        lead: 'Administratie, belastingadvies en financieel advies voor ondernemers in Roosendaal en omgeving. Geen papierwinkel, geen dure software, wel een vast gezicht dat je zaken kent.',
        primaryCta: intro,
        secondaryCta: cta('Bekijk wat we doen', '#diensten'),
        note: 'Een kennismaking is vrijblijvend en kost je een half uur.',
        image: photo('home-gesprek', 'Twee mensen bespreken samen de stukken aan een bureau met een laptop'),
        badgeTitle: 'Een team van 7',
        badgeText: 'Korte lijnen, vaste contactpersoon',
      },
      {
        _type: 'keyFacts',
        items: [
          {value: 'Roosendaal', label: 'Gewoon bij je om de hoek'},
          {value: '7 mensen', label: 'Je kent ze bij naam'},
          {value: 'Binnen 1 dag', label: 'Reactie op je vraag'},
          {value: 'Vaste prijs', label: 'Vooraf duidelijk, geen verrassingen'},
        ],
      },
      {
        _type: 'services',
        eyebrow: 'Wat we doen',
        title: 'Van de boekhouding tot de grote beslissingen',
        lead: 'Je kunt bij ons terecht voor de maandelijkse routine, maar net zo goed voor het moment dat er echt iets op het spel staat.',
      },
      {
        _type: 'audience',
        eyebrow: 'Voor wie',
        title: 'Van net begonnen tot flink gegroeid',
        items: items([
          ["Zzp'ers", 'Eén aanspreekpunt voor je aangifte en je administratie.'],
          ['Mkb met personeel', 'Van loonadministratie tot de jaarrekening.'],
          ['Starters', 'We zetten het samen op, zodat je goed begint.'],
          ['Vastgoedinvesteerders', 'Fiscaal advies dat op vastgoed is toegesneden.'],
        ]),
      },
      team(photo('aan-tafel', 'Handen boven documenten op een tafel met laptops')),
      {
        _type: 'steps',
        eyebrow: 'Zo werkt het',
        title: 'In drie stappen uit je administratie',
        items: items([
          ['Kennismaken', 'Een half uur, vrijblijvend, bij ons op kantoor of digitaal. We horen wat je doet en waar je tegenaan loopt.'],
          ['Een voorstel op maat', 'Je krijgt zwart op wit wat we doen en wat het kost. Een vaste prijs per maand, zodat je nooit voor verrassingen staat.'],
          ['Wij nemen het over', 'Wij regelen het verder. Jij krijgt op vaste momenten een duidelijk overzicht en weet precies hoe je ervoor staat.'],
        ]),
      },
      {
        _type: 'switching',
        eyebrow: 'Overstappen',
        title: 'Al een boekhouder? Overstappen is zo geregeld',
        body: 'Veel ondernemers stellen het uit omdat ze gedoe verwachten. In de praktijk valt dat mee. Wij nemen het grootste deel van jou over.',
        cta: cta('Vraag een overstapgesprek aan', '#contact'),
        items: items([
          ['Jij zegt op', 'Eén mailtje naar je huidige kantoor. Wij geven je de tekst.'],
          ['Wij vragen je dossier op', 'Dat loopt tussen de kantoren onderling, daar heb jij geen werk aan.'],
          ['Wij nemen het over', 'Je loopt geen termijn mis, ook niet als je midden in het jaar overstapt.'],
        ]),
      },
      {
        _type: 'benefits',
        eyebrow: 'Waarom ondernemers voor ons kiezen',
        title: 'Meedenken, en een stap verder denken',
        image: photo('ondernemer-winkel', 'Winkelier helpt lachend een klant aan de toonbank'),
        items: items([
          ['Geen kostbare uren kwijt.', 'Jouw tijd gaat naar je klanten, niet naar bonnetjes.'],
          ['Altijd inzicht in de stand van zaken.', 'Duidelijke overzichten, geen cijferbrij.'],
          ['Geen dure software nodig.', 'Je hoeft zelf geen abonnement aan te schaffen of bij te houden.'],
          ['Korte lijnen en direct contact.', 'Geen callcenter, gewoon iemand die je kent en je dossier kent.'],
          ['Overdag afgehandeld.', 'Wij werken je administratie gewoon onder werktijd weg.'],
        ]),
      },
      {
        _type: 'reviews',
        eyebrow: 'Ervaringen',
        title: 'Wat onze klanten zeggen',
        link: cta('Bekijk alle reviews', 'https://share.google/NcifI8SkQAMrVdCga'),
        reviews: ['Abbas Hoteit', 'Dennis Crusio', 'Monk Peters'].map((name) => ref('review', name)),
      },
      {
        _type: 'faqs',
        eyebrow: 'Veelgestelde vragen',
        title: 'Goed om te weten',
        intro: 'Staat je vraag er niet bij? Bel gerust, we denken graag even mee.',
        link: cta('Bekijk alle vragen', 'vragen'),
        faqs: faqs(
          'Wat kost het om mijn administratie uit te besteden?',
          'Kan ik midden in het jaar overstappen?',
          'Moet ik zelf software aanschaffen?',
        ),
      },
      contactForm(
        'Even sparren over jouw situatie?',
        'Laat je gegevens achter, dan bellen we je binnen één werkdag terug. Je zit nergens aan vast.',
      ),
    ]),

    page(
      'administratie',
      'Administratie',
      {
        description: `${NAME} ontzorgt je en geeft duidelijk inzicht in het financiële reilen en zeilen van je onderneming.`,
      },
      [
        {
          _type: 'pageHero',
          title: 'Geen omkijken meer naar je administratie',
          lead: text(
            'Een goede administratie is de basis van een gezonde onderneming, dus ook van die van jou. Staat die basis, dan kun jij je richten op wat voor je bedrijf belangrijk is. En je vindt belangrijke informatie altijd terug.',
          ),
          primaryCta: intro,
          visual: 'photo',
          image: photo('administratie', 'Bureau van boven gezien met laptop, rekenmachine en papieren'),
        },
        {
          _type: 'textWithList',
          title: 'Wij ontzorgen je volledig',
          body: text(
            'Het is verstandig om genoeg aandacht aan je administratie te besteden en die up-to-date te houden. Maar niet elke ondernemer heeft de kennis of de tijd om al dat werk zelf te doen.',
            `${NAME} neemt het je uit handen en geeft je duidelijk inzicht in het financiële reilen en zeilen van je onderneming.`,
          ),
          listType: 'explained',
          items: [
            {text: 'Je financiële zaken', description: text('Wij verwerken ze en houden alles actueel.')},
            {text: 'Salarisadministratie', description: text('Die verzorgen we voor je.')},
            {
              text: 'Een goede start',
              description: text(
                'Net begonnen? We helpen je op weg met [startersbegeleiding](startersbegeleiding).',
              ),
            },
          ],
        },
        serviceLinks(),
        contactForm(
          'Benieuwd hoe wij dit doen?',
          'Laat je gegevens achter, dan nemen we contact met je op en vertellen we je wat de mogelijkheden zijn.',
          'Administratie uitbesteden',
        ),
      ],
    ),

    page(
      'belastingadvies',
      'Belastingadvies',
      {
        description: `${NAME} is de plek voor belastingadvies. Wij zorgen ervoor dat je alle fiscale mogelijkheden benut.`,
      },
      [
        {
          _type: 'pageHero',
          title: 'Hoe besparen we je zoveel mogelijk belasting?',
          lead: text(
            'Wij zijn je spin in het web binnen de fiscale wetgeving. We zorgen ervoor dat je alle mogelijkheden benut die de wet je biedt. Dat is namelijk je goed recht.',
          ),
          primaryCta: intro,
          secondaryCta: cta('Aangifte uitbesteden', 'aangifte-inkomstenbelasting'),
          visual: 'photo',
          image: photo('belastingadvies', 'Iemand rekent iets na en schrijft het op in een notitieboek'),
        },
        {
          _type: 'textWithList',
          title: 'Samen zoeken we het antwoord',
          body: text(
            'Onze ondersteuning bij belastingen draait om één vraag: hoe kunnen we jou zoveel mogelijk belasting besparen?',
            'Ervaren adviseurs vertellen je hoe je binnen de wettelijke mogelijkheden de winst kunt drukken, welke constructie het voordeligst is en van welke fiscale maatregelen jij en je bedrijf gebruik kunnen maken.',
          ),
          listType: 'topics',
          listTitle: 'Alle kennis in huis voor onder andere',
          items: listItems([
            'Fiscale subsidies',
            'Alle belastingaangiften',
            'Betalingsregeling aanvragen',
            'Pensioenberekeningen',
            'Belastingconstructies',
            'De voordeligste auto van de zaak',
          ]),
        },
        {
          _type: 'highlight',
          title: 'Profiteer van belastingvoordelen',
          intro:
            'Alle belastingvoordelen voor ondernemers passen we toe, natuurlijk in overleg met jou. Het geeft rust om te weten dat je geen problemen krijgt en toch zo weinig mogelijk belasting betaalt.',
          checks: [
            'Je maakt gebruik van alle belastingvoordelen voor ondernemers',
            'Je slaapt rustig, zonder problemen of boetes',
            'Wij verdienen onszelf terug door je belasting te besparen',
          ],
        },
        serviceLinks(),
        contactForm(
          'Benieuwd wat jij kunt besparen?',
          'Laat je gegevens achter, dan nemen we contact met je op en vertellen we je van welke belastingvoordelen je kunt profiteren.',
          'Belastingadvies',
        ),
      ],
    ),

    page(
      'financiering',
      'Financiering',
      {
        description: `${NAME} maakt complexe processen eenvoudiger en geeft je deskundig financieel advies bij een financiering.`,
      },
      [
        {
          _type: 'pageHero',
          title: 'De juiste financiering vinden, samen met ons',
          lead: text(
            'Wij maken complexe processen eenvoudiger en geven je deskundig financieel advies bij een financiering. We staan naast je, in elke fase van je ondernemerschap. Zo weet je zeker dat je de juiste beslissingen neemt.',
          ),
          primaryCta: intro,
          visual: 'photo',
          image: photo('financiering', 'Drie mensen ondertekenen een contract aan tafel'),
        },
        {
          _type: 'topics',
          title: 'Hier helpen we je bij',
          items: items([
            ['Aankoop en verkoop', 'Begeleiding bij het hele traject als je een bedrijf koopt of verkoopt.'],
            ['Bedrijfswaardering', 'Weten wat een onderneming waard is voordat je beslist.'],
            ['Bedrijfsactiviteiten financieren', 'De juiste financiering voor wat je met je bedrijf wilt doen.'],
          ]),
        },
        {
          _type: 'infoPanel',
          title: 'Jarenlange ervaring in overnames, waarderingen en financieringen',
          body: text(
            'Financiële transacties hebben vaak haken en ogen en vragen om veel uitzoekwerk. Wij nemen dat volledig van je over en weten precies waar we op moeten letten. Zo beslis je altijd op basis van de juiste informatie.',
            'Daarbij kijken we niet alleen naar de zakelijke kant. We hebben ook aandacht voor de emotionele kant.',
          ),
        },
        serviceLinks(),
        contactForm(
          'Benieuwd wat er mogelijk is?',
          'Laat je gegevens achter, dan nemen we contact met je op om je te informeren.',
          'Financiering of overname',
        ),
      ],
    ),

    page(
      'startersbegeleiding',
      'Startersbegeleiding',
      {
        description:
          'Met onze startersbegeleiding voldoe je aan alle eisen en zet je op de juiste manier een administratie voor je bedrijf op.',
      },
      [
        {
          _type: 'pageHero',
          title: 'De beste start voor je bedrijf',
          lead: text(
            'De bedrijfsnaam en het logo zijn bedacht, en misschien staat je website er al. Dat zijn de leukste dingen aan een nieuw bedrijf. Er zit ook een kant aan waar je misschien wat hulp bij kunt gebruiken.',
          ),
          primaryCta: intro,
          visual: 'photo',
          image: photo('starter-atelier', 'Ondernemer belt achter een laptop in het eigen atelier'),
        },
        {
          _type: 'steps',
          title: 'Van rechtsvorm tot eerste aangifte',
          lead: 'Als je een bedrijf start, komt er van alles op je af. We lopen het samen met je door.',
          items: items([
            ['De juiste rechtsvorm', 'Het begint al bij de keuze voor de rechtsvorm van je bedrijf.'],
            ['Kamer van Koophandel en Belastingdienst', 'Beide hebben regels en eisen waar je bedrijf aan moet voldoen. Wij zorgen dat je dat doet.'],
            ['Je administratie', 'We zetten die samen vanaf het begin op de juiste manier op.'],
            ['Regelingen van de Belastingdienst', 'We maken je ermee bekend, zodat je het meeste uit je bedrijf haalt.'],
          ]),
        },
        {
          _type: 'highlight',
          title: 'Heb je hier al van gehoord?',
          keywords: [
            'Kwartaalaangifte',
            'Btw aftrekken',
            'Regeling voor kleine ondernemers',
            'Negatieve belasting',
          ],
          closing:
            'Zo niet, dan is dat geen probleem. Wij leggen je uit wat het betekent en wat het voor jouw bedrijf doet.',
        },
        serviceLinks(),
        contactForm(
          'Ben jij een starter?',
          'Heb je interesse in onze startersbegeleiding? Vul het formulier in, dan nemen we contact met je op voor een persoonlijke kennismaking.',
          'Ik start een bedrijf',
        ),
      ],
    ),

    page(
      'vastgoed-investeringen',
      'Vastgoedinvesteringen',
      {description: `${NAME} is al jaren een betrouwbare partner bij al je vastgoedinvesteringen.`},
      [
        {
          _type: 'pageHero',
          title: 'Je partner voor vastgoed\u00adinvesteringen',
          lead: text(
            'Als investeerder in vastgoed moet je kunnen rekenen op fiscaal advies dat bij de sector past. Ons team is al jaren een betrouwbare partner bij vastgoedinvesteringen en alles wat daarbij komt kijken.',
          ),
          primaryCta: intro,
          visual: 'drawing',
        },
        {
          _type: 'statement',
          title:
            'Hoe structureer en financier je je investeringen en overnames, terwijl de wetgeving in binnen- en buitenland steeds verandert?',
          body: 'Een goed onderbouwde, strategische beslissing over je vastgoedportefeuille vraagt om inzicht in dit soort vragen. Onze gespecialiseerde fiscale vastgoedadviseurs hebben de antwoorden paraat, zodat jij je kunt richten op je core business.',
        },
        {
          _type: 'mediaText',
          title: 'Eén team, van begin tot eind',
          body: text(
            'Met geïntegreerd advies, toegespitst op jouw situatie, werkt ons toegewijde team toe naar een succesvolle afloop van ieder vastgoedproject.',
          ),
          image: photo('gevels', 'Rij Nederlandse gevels met fietsen ervoor'),
        },
        serviceLinks(),
        contactForm(
          'Van plan om in vastgoed te investeren?',
          'Heb je behoefte aan advies? Vul het formulier in, dan nemen we zo snel mogelijk contact met je op voor een persoonlijke kennismaking.',
          'Vastgoed',
        ),
      ],
    ),

    page(
      'financiele-dienstverlening',
      'Financiële dienstverlening',
      {
        description:
          'Met onze financiële dienstverlening brengen we structuur aan in je hele financiële situatie.',
      },
      [
        {
          _type: 'pageHero',
          title: 'Weer overzicht in je financiën',
          lead: text(
            'Ken je dat gevoel dat je het overzicht kwijt bent? Dat je van alles hebt geregeld, maar je afvraagt of het ook echt goed is geregeld? Wij brengen structuur aan in je hele financiële situatie.',
          ),
          primaryCta: intro,
          visual: 'photo',
          image: photo('adviesgesprek', 'Twee vrouwen in gesprek aan een bureau op kantoor'),
        },
        {
          _type: 'textWithList',
          title: 'Wat is financiële planning?',
          body: text(
            'Financiële planning is een verzamelnaam voor planning op financieel, fiscaal en juridisch gebied. Die heb je nodig in elke levensfase. We analyseren je situatie en kijken wat er verandert.',
            'Want wetgeving verandert voortdurend, en niet alleen die voor pensioenen.',
          ),
          listType: 'topics',
          listTitle: 'Wetten die in beweging zijn',
          items: listItems([
            'Pensioenwetgeving',
            'Belastingwetgeving',
            'Erfrecht',
            'Arbeidsongeschiktheidswetgeving',
            'Zorgstelsel',
          ]),
        },
        {
          _type: 'highlight',
          title: 'Ook je eigen leven verandert',
          intro:
            'Al deze gebeurtenissen hebben financiële gevolgen. Ze werken door in je inkomen en je vermogen.',
          keywords: [
            'Trouwen',
            'De geboorte van een kind',
            'Verhuizen',
            'Echtscheiding',
            'Hypotheek (over)sluiten',
            'Arbeidsongeschiktheid',
            'Overlijden',
            'Beleggen',
            'Bedrijfsoverdracht',
            '(Eerder) stoppen met werken',
          ],
        },
        {
          _type: 'textWithList',
          title: 'Wat een financieel plan je laat zien',
          body: text(
            'Financiële planning geeft inzicht in je financiële levensloop. In het plan zie je wat de gevolgen zijn voor:',
          ),
          listType: 'benefits',
          items: listItems(['Je netto besteedbaar inkomen', 'De ontwikkeling van je vermogen']),
        },
        serviceLinks(),
        contactForm(
          'Behoefte aan begeleiding?',
          'Wil je hulp bij je financiële zaken of planning? Vul het formulier in, dan nemen we zo snel mogelijk contact met je op voor een persoonlijke kennismaking.',
          'Iets anders',
        ),
      ],
    ),

    page(
      'aangifte-inkomstenbelasting',
      'Aangifte inkomstenbelasting',
      {
        description:
          'Vanaf 1 maart kun je weer aangifte inkomstenbelasting doen. Lees wanneer het verstandig is om dat uit te besteden.',
      },
      [
        {
          _type: 'pageHero',
          title: 'Aangifte inkomstenbelasting',
          lead: text(
            'Vanaf 1 maart kun je weer belastingaangifte doen over het afgelopen jaar. Besteed je die uit, als bedrijf of als particulier? Dan zorgen wij dat je alle mogelijkheden binnen de fiscale wetgeving benut.',
          ),
          primaryCta: cta('Vraag informatie aan', '#contact'),
          visual: 'photo',
          image: photo('aangifte', 'Handen op een rekenmachine naast een toetsenbord'),
        },
        {
          _type: 'textWithList',
          title: 'Waarom je aangifte uitbesteden?',
          body: text(
            'Alle mogelijkheden benutten is je goed recht. Onze ondersteuning houdt in dat we samen een antwoord vinden op de vraag: hoe kunnen we je zoveel mogelijk belasting besparen?',
          ),
          listType: 'benefits',
          items: listItems([
            'Je bespaart veel tijd en geld',
            'Professionals doen je aangifte, dus je weet zeker dat het goed gebeurt',
            'Je weet zeker dat je niet te veel belasting betaalt',
            'Je hebt géén DigiD nodig',
          ]),
        },
        {
          _type: 'topics',
          title: 'Wanneer is uitbesteden verstandig?',
          lead: 'Kijk of je jezelf herkent in een van deze punten.',
          items: items([
            ['Je bezit onroerend goed', 'Daaronder vallen een eigen huis, een kantoor- of winkelpand en gebouwen die je verhuurt.'],
            ['Je hebt veel spaargeld of je belegt in aandelen', 'Hoe zit het dan precies met de inkomstenbelasting? Wij geven je de antwoorden.'],
            ['Je mag gebruikmaken van aftrekposten', 'Bepaalde kosten, zoals zorgkosten, studiekosten en alimentatie, mag je aftrekken. Dat geldt ook voor sommige giften aan goede doelen en voor vrijwilligerswerk. Wij zoeken voor je uit welke kosten je mag aftrekken.'],
            ['Je werkt in het buitenland', 'In elk land gelden weer andere regels voor de loonbelasting. Laat daarom professionals uitzoeken wat je aan inkomstenbelasting moet betalen.'],
            ['Je bent ondernemer met een eenmanszaak of vof', 'Je weet natuurlijk dat zakelijke kosten van je inkomen worden afgetrokken. Maar welke kosten mag je op de zaak zetten?'],
          ]),
        },
        contactForm(
          'Vraag vrijblijvend informatie aan',
          'Benieuwd van welke belastingvoordelen jij kunt profiteren? Laat je gegevens achter, dan nemen we contact met je op.',
          'Belastingadvies',
        ),
      ],
      {parent: ref('page', 'belastingadvies')},
    ),

    page(
      'over-ons',
      'Over ons',
      {description: `${NAME} neemt je administratie uit handen. Wij denken overal in mee.`},
      [
        {
          _type: 'pageHero',
          title: 'Wij denken mee, en denken verder',
          lead: text(
            `${NAME} is een middelgroot kantoor in Roosendaal. Met zijn zevenen runnen we ‘ons’ administratiekantoor. Dat zegt al hoe wij als medewerkers in het bedrijf staan.`,
          ),
          primaryCta: cta('Plan een kennismaking', 'contact'),
          visual: 'photo',
          image: photo('over-ons', 'Twee vrouwen overleggen aan een grote houten tafel'),
        },
        {
          _type: 'textWithList',
          title: 'Direct en persoonlijk contact',
          body: text(
            'Door onze inzet zijn we zeer betrokken bij onze cliënten. Bij ons gaan aanvragen niet in viervoud of over meerdere schijven. Je hebt direct, persoonlijk contact. Dat is een groot pluspunt van ons kantoor en onze cliënten ervaren het als heel positief.',
            'Je [administratie](administratie) uit handen geven is iets heel persoonlijks. Vertrouwen en een klik zijn daarom erg belangrijk. Een goede boekhouder verdient zijn geld terug, maar alleen als hij bereid is met je mee te denken.',
          ),
          listType: 'benefits',
          listTitle: 'Even op een rij',
          items: listItems([
            'Geen kostbare uren waarin je niet met je vak bezig bent',
            'Je administratie wordt professioneel en zeer accuraat verzorgd',
            'Je hebt altijd inzicht in je administratie en de stand van zaken',
            'Je hoeft geen dure software aan te schaffen',
            'Duidelijke overzichten',
            'Korte lijnen',
            'Direct, laagdrempelig en persoonlijk contact',
          ]),
        },
        team(photo('overleg', 'Iemand legt iets uit tijdens een overleg met een laptop')),
        {
          _type: 'mediaText',
          title: 'Op zondagavond nog even de administratie bijwerken?',
          body: text(
            'Als ondernemer wil je aan het werk zijn en doen waar je goed in bent. Met een eenmanszaak of als zzp’er is het veel en hard werken. Dan is de administratie op zondagavond een hele opgave.',
            'Wij kennen dat probleem niet. Wij doen de administratie namelijk gewoon overdag. Dat is ons vak, en we doen het met veel plezier.',
          ),
          closing: 'Dus geen papierbergen meer op je bureau.',
          cta: cta('Plan een kennismaking', 'contact'),
          image: photo('vakvrouw', 'Vakvrouw aan het werk in een lichte werkplaats'),
        },
      ],
    ),

    page(
      'vragen',
      'Vragen',
      {
        title: 'Veelgestelde vragen',
        description:
          'Antwoord op vragen over overstappen, kosten, btw, aangifte en starten. Met een fiscale kalender en boekhoudtaal in gewoon Nederlands.',
      },
      [
        {
          _type: 'pageHero',
          title: 'Goed om te weten',
          lead: text(
            'De vragen die ondernemers het vaakst hebben over hun cijfers, met een antwoord waar je iets aan hebt.',
          ),
          visual: 'none',
        },
        {
          _type: 'faqTopics',
          topics: [
            {
              title: 'Kennismaken en overstappen',
              faqs: faqs(
                'Kan ik midden in het jaar overstappen?',
                'Zit ik na een kennismaking ergens aan vast?',
                'Wat neem ik mee naar een kennismaking?',
              ),
            },
            {
              title: 'Kosten en samenwerken',
              faqs: faqs(
                'Wat kost het om mijn administratie uit te besteden?',
                'Moet ik zelf software aanschaffen?',
                'Krijg ik een vast aanspreekpunt?',
                'Hoe snel krijg ik antwoord op een vraag?',
              ),
            },
            {
              title: 'Administratie en btw',
              faqs: faqs(
                'Hoe vaak moet ik btw-aangifte doen?',
                'Hoe lang moet ik mijn administratie bewaren?',
                'Wat is de kleine\u00adondernemers\u00adregeling?',
                'Welke kosten mag ik op de zaak zetten?',
              ),
            },
            {
              title: 'Aangifte inkomstenbelasting',
              faqs: faqs(
                'Wanneer moet ik aangifte doen?',
                'Ik red het niet voor 1 mei. Wat nu?',
                'Heb ik mijn DigiD nodig als jullie de aangifte doen?',
                'Werken jullie ook voor particulieren?',
              ),
            },
            {
              title: 'Een bedrijf starten',
              faqs: faqs(
                'Welke rechtsvorm past bij mij?',
                'Vanaf wanneer moet ik een administratie bijhouden?',
              ),
            },
          ],
        },
        {
          _type: 'fiscalCalendar',
          title: 'Fiscale kalender 2027',
          intro:
            'Uiterste datums voor ondernemers met een kwartaalaangifte. Valt de datum in het weekend, zorg dan dat je betaling op vrijdag de deur uit is.',
          deadlines: [
            {date: '2027-01-31', topic: 'Btw-aangifte', body: 'Vierde kwartaal van 2026'},
            {date: '2027-03-01', topic: 'Inkomstenbelasting', body: 'Je kunt aangifte doen over 2026'},
            {date: '2027-04-30', topic: 'Btw-aangifte', body: 'Eerste kwartaal'},
            {date: '2027-05-01', topic: 'Inkomstenbelasting', body: 'Aangifte binnen, of uitstel aangevraagd'},
            {date: '2027-07-31', topic: 'Btw-aangifte', body: 'Tweede kwartaal'},
            {date: '2027-10-31', topic: 'Btw-aangifte', body: 'Derde kwartaal'},
          ],
        },
        {
          _type: 'glossary',
          title: 'Boekhoudtaal, maar dan in gewoon Nederlands',
          items: [
            {term: 'Jaarrekening', meaning: 'Het rapport van je jaar: wat je verdiende, wat je bezit en wat je nog moet betalen.'},
            {term: 'Voorlopige aanslag', meaning: 'Een schatting van je belasting, die je alvast in delen betaalt of terugkrijgt.'},
            {term: 'Voorbelasting', meaning: 'De btw die jij aan anderen betaalt en meestal mag terugvragen.'},
            {term: 'Liquiditeit', meaning: 'Of er genoeg geld op de rekening staat om de rekeningen van deze maand te betalen.'},
            {term: 'Afschrijven', meaning: 'De kosten van iets duurs, zoals een machine, verdelen over de jaren dat je het gebruikt.'},
            {term: 'Debiteuren en crediteuren', meaning: 'Debiteuren moeten jou nog betalen. Crediteuren betaal jij nog.'},
          ],
        },
        {
          _type: 'ctaBand',
          title: 'Staat je vraag er niet bij?',
          body: 'Bel gerust, we denken graag even mee. We zijn er van maandag tot en met vrijdag, van 08.00 tot 16.30.',
          cta: cta('Stel je vraag', 'contact'),
          image: photo('telefoon', 'Vrouw aan de telefoon achter een bureau met een laptop'),
        },
      ],
    ),

    page(
      'contact',
      'Contact',
      {
        description: `Neem contact op met ${NAME} in Roosendaal. Bel 0165 55 80 02 of laat je gegevens achter.`,
      },
      [
        {
          _type: 'pageHero',
          title: 'Neem gerust contact op',
          lead: text(
            'Voor alles rondom [administratie](administratie), [financiële dienstverlening](financiele-dienstverlening), [belastingadvies](belastingadvies), [startersbegeleiding](startersbegeleiding), [vastgoedinvesteringen](vastgoed-investeringen) of [financiering](financiering).',
          ),
          visual: 'none',
        },
        contactForm(
          'Vraag meer informatie aan',
          'De eerste stap zetten naar meer overzicht in je financiën of onderneming? Laat je gegevens achter. Of nog beter: maak een afspraak, dan vertellen we je persoonlijk over de mogelijkheden en onze werkwijze.',
          'Administratie uitbesteden',
          '5 velden',
        ),
        {
          _type: 'contactOptions',
          title: 'Liever direct?',
          items: [
            {channel: 'phone', body: 'Bel ons, ma t/m vr van 08.00 tot 16.30'},
            {channel: 'email', body: 'Stuur een mail'},
            {channel: 'route', body: 'Vijfhuizenberg 157, Roosendaal'},
            {channel: 'facebook', body: 'Lees wat mensen over ons zeggen'},
          ],
        },
        {
          _type: 'steps',
          title: 'Zo gaat een kennismaking',
          image: photo('kennismaken', 'Twee mensen in gesprek aan tafel met koffie en een laptop'),
          items: items([
            ['We bellen je', 'Binnen één werkdag nadat je je gegevens hebt achtergelaten. We prikken samen een moment.'],
            ['Een half uur aan tafel', 'Bij ons op kantoor of digitaal. Je vertelt wat je doet en waar je tegenaan loopt.'],
            ['Een voorstel op maat', 'Je krijgt zwart op wit wat we doen en wat het kost. Daarna beslis je rustig zelf.'],
          ]),
        },
        {
          _type: 'infoPanel',
          title: 'Handig om bij de hand te hebben',
          body: text(
            'Niets hiervan is verplicht. Het helpt ons wel om je snel een goed antwoord te geven.',
          ),
          link: cta('Bekijk de veelgestelde vragen', 'vragen'),
          checks: [
            'Je laatste jaarrekening of belastingaangifte',
            'Je meest recente btw-aangifte',
            'Het aantal facturen en bonnen per maand, ongeveer',
            'De vraag waar je het liefst morgen vanaf bent',
          ],
        },
      ],
    ),

    page(
      'bedankt',
      'Bedankt',
      {
        description: 'Bedankt voor je bericht. We nemen zo snel mogelijk contact met je op.',
        noIndex: true,
      },
      [
        {
          _type: 'confirmation',
          title: 'Bedankt!',
          body: 'Gefeliciteerd met het zetten van je eerste stap. We nemen zo snel mogelijk contact met je op om kennis te maken. Bekijk intussen onze diensten.',
          cta: cta('Terug naar home', 'home'),
        },
        serviceLinks('Onze diensten'),
      ],
    ),
  ]
}
