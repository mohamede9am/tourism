import type { GermanPlace } from '../german';

const IN_HISTORIC = 'Im historischen Kairo, seit 1979 UNESCO-Welterbe.';

/** The Citadel, the mosques, the bazaar and Old Cairo. The facts and their sources are those of the English pages. */
export const PLACES_OLD_CITY_DE: Readonly<Record<string, GermanPlace>> = {
  citadel: {
    slug: 'zitadelle-von-kairo',
    name: 'Zitadelle von Kairo',
    title: 'Zitadelle von Kairo: Geschichte und Öffnungszeiten',
    summary: `Die Festung auf dem Hügel über der Altstadt. ${IN_HISTORIC}`,
    body: [
      'Die Zitadelle des Saladin (Salah ad-Din) steht auf den Mokattam-Hügeln über der Altstadt. Saladin gab sie 1176 in Auftrag; vollendet wurde sie unter Sultan al-Kamil, der hier einzog und sie zur Residenz der Herrscher Ägyptens machte.',
      'Sitz der Macht blieb sie, bis Khedive Ismail die Residenz Mitte des 19. Jahrhunderts in den Abdeen-Palast in der Innenstadt verlegte. Geblieben ist ein ummauerter Hügel mit drei Moscheen, drei Museen und freiem Blick über Kairo.',
    ],
    facts: [
      ['In Auftrag gegeben von', 'Saladin, 1176'],
      ['Vollendet unter', 'Sultan al-Kamil'],
      ['Lage', 'Auf den Mokattam-Hügeln'],
      ['Innerhalb der Mauern', 'Drei Moscheen und drei Museen'],
      ['Geöffnet', '8:00 bis 17:00 Uhr'],
    ],
    sections: [
      {
        heading: 'Was gibt es in der Zitadelle von Kairo zu sehen?',
        paragraphs: [
          '[[attraction:muhammad-ali-mosque|Die Muhammad-Ali-Moschee]], 1830 begonnen, sieht jeder zuerst. An zwei älteren Moscheen läuft man leicht vorbei: der Moschee des Mamluken-Sultans an-Nasir Muhammad und der Moschee des Suleiman Pascha aus osmanischer Zeit.',
          'Die Museen sind das Militärmuseum in einem Palast Muhammad Alis, der seit 1949 Museum ist, das Polizeimuseum und das Museum im Al-Gawhara-Palast. In der nördlichen Umfassung stehen noch Türme aus der Zeit Saladins und al-Kamils.',
        ],
        figures: [
          {
            type: 'timeline',
            title: 'Jede Herrschaft hinterließ ein Bauwerk innerhalb der Mauern',
            items: [
              { label: 'Saladin gibt die Zitadelle in Auftrag', period: '1176' },
              { label: 'Vollendung unter al-Kamil', period: '1207' },
              { label: 'Muhammad-Ali-Moschee', period: '1830–1849' },
              { label: 'Das Militärmuseum zieht ein', period: '1949' },
            ],
          },
        ],
      },
      {
        heading: 'Welche Öffnungszeiten und Tickets hat die Zitadelle?',
        paragraphs: [
          'Das Ministerium für Tourismus und Altertümer nennt für die Zitadelle 8:00 bis 17:00 Uhr; der Ticketschalter des Militärmuseums schließt um 16:00 Uhr. Gelesen am 23. Dezember 2026.',
          'Für die Zitadelle gibt es ein gemeinsames Geländeticket, dessen Preis sich nach der Staatsangehörigkeit richtet, mit einem Tarif für Studierende. Die aktuellen Preise stehen auf der Seite des Ministeriums, der ersten Quelle unten.',
        ],
      },
      {
        heading: 'Wie besucht man die Zitadelle?',
        paragraphs: [
          'An unserem Altstadttag kommt sie nach dem koptischen Kairo und vor der [[attraction:sultan-hassan|Sultan-Hassan-Moschee]], die am Fuß des Hügels steht.',
        ],
      },
    ],
    faq: [
      [
        'Wer hat die Zitadelle von Kairo gebaut?',
        'Saladin gab sie 1176 in Auftrag. Vollendet wurde sie unter Sultan al-Kamil.',
      ],
      [
        'Wie heißt die große Moschee in der Zitadelle?',
        'Muhammad-Ali-Moschee, auch Alabastermoschee genannt. Der Bau begann 1830.',
      ],
      [
        'Ist die Zitadelle dasselbe wie die Muhammad-Ali-Moschee?',
        'Nein. Die Moschee ist ein Gebäude innerhalb der Zitadelle, mehr als sechs Jahrhunderte nach ihr begonnen.',
      ],
    ],
  },

  'sultan-hassan': {
    slug: 'sultan-hassan-moschee',
    name: 'Sultan-Hassan-Moschee',
    title: 'Sultan-Hassan-Moschee in Kairo: Geschichte und Besuch',
    summary: `Moschee und Schule am Fuß der Zitadelle. ${IN_HISTORIC}`,
    body: [
      'Die Moschee und Madrasa des Sultans Hassan ist der große Bau des mamlukischen Kairo. Sie entstand zwischen 1356 und 1363 gegenüber der Zitadelle und vereinte eine Madrasa, eine Freitagsmoschee und ein Mausoleum unter einem Dach.',
    ],
    facts: [
      ['Erbaut', '1356–1363'],
      ['Erbaut für', 'Den Mamluken-Sultan Hassan'],
      ['Vereinte', 'Madrasa, Moschee und Mausoleum'],
      ['Lage', 'Gegenüber der Zitadelle'],
      ['Nebenan', 'Ar-Rifai-Moschee, 19. Jahrhundert'],
    ],
    sections: [
      {
        heading: 'Worauf sollte man in der Sultan-Hassan-Moschee achten?',
        paragraphs: [
          'Auf den Hof. Vier große gewölbte Hallen öffnen sich zu ihm, eine an jeder Seite, und die Madrasa beherbergte vier Schulen des sunnitischen Rechts, jede in ihrer eigenen Ecke des Gebäudes.',
        ],
        figures: [
          {
            type: 'stats',
            title: 'Ein Bau, vier Hallen, vier Rechtsschulen',
            items: [
              { value: '1356–1363', label: 'Bauzeit' },
              { value: '4', label: 'gewölbte Hallen rund um den Hof' },
              { value: '4', label: 'Schulen des sunnitischen Rechts lehrten hier' },
            ],
          },
        ],
      },
      {
        heading: 'Welche Moschee steht neben Sultan Hassan?',
        paragraphs: [
          'Die Ar-Rifai-Moschee. Sie sieht aus wie ein Zwilling, ist aber fünf Jahrhunderte jünger: Sie wurde im 19. Jahrhundert passend zu ihrer Nachbarin aus dem 14. Jahrhundert gebaut. Das Ministerium für Tourismus und Altertümer nennt für sie 9:00 bis 17:00 Uhr.',
        ],
      },
      {
        heading: 'Wie besucht man sie?',
        paragraphs: [
          'Sie steht am Fuß der [[attraction:citadel|Zitadelle]]. An unserem Altstadttag sehen Sie beide nacheinander.',
        ],
      },
    ],
    faq: [
      [
        'Wer hat die Sultan-Hassan-Moschee gebaut?',
        'Der Mamluken-Sultan Hassan. Die Anlage entstand zwischen 1356 und 1363.',
      ],
      [
        'Was ist der Unterschied zwischen Sultan Hassan und der Ar-Rifai-Moschee?',
        'Die Anlage Sultan Hassans stammt aus dem 14. Jahrhundert. Die Ar-Rifai-Moschee daneben wurde im 19. Jahrhundert passend dazu gebaut.',
      ],
      [
        'Liegt die Sultan-Hassan-Moschee in der Nähe der Zitadelle?',
        'Ja. Sie steht gegenüber der Zitadelle, am Fuß des Hügels.',
      ],
    ],
  },

  'al-azhar': {
    slug: 'al-azhar-moschee',
    name: 'Al-Azhar-Moschee',
    title: 'Al-Azhar-Moschee in Kairo: Geschichte und Besuch',
    summary: `Die Moschee im Herzen der Altstadt, neben dem Khan el-Khalili. ${IN_HISTORIC}`,
    body: [
      'Al-Azhar wurde für die neue Stadt gebaut. Dschauhar as-Siqilli, der fatimidische Feldherr, der Ägypten eroberte, gründete sie 970 als Freitagsmoschee von al-Qahira, der Stadt, die wir Kairo nennen, ein Jahr nach der Stadt selbst. Das erste Freitagsgebet fand 972 statt.',
      'Bald begann auch der Unterricht. Der erste geregelte Unterricht stammt aus dem Jahr 988, als 35 Gelehrte in der Nähe untergebracht und für das Lehren bezahlt wurden. Al-Azhar wurde zu einem führenden Zentrum islamischer Gelehrsamkeit.',
    ],
    facts: [
      ['Gegründet', '970'],
      ['Gründer', 'Dschauhar as-Siqilli'],
      ['Erstes Freitagsgebet', '972'],
      ['Erster geregelter Unterricht', '988'],
      ['Lage', 'Neben dem Khan el-Khalili'],
    ],
    sections: [
      {
        heading: 'Warum ist al-Azhar wichtig?',
        paragraphs: [
          'Weil Moschee und Stadt gemeinsam beginnen. Wer in ihrem Hof steht, steht in dem Bau, den die Fatimiden vor mehr als tausend Jahren für ihre neue Hauptstadt errichteten.',
        ],
        figures: [
          {
            type: 'timeline',
            title: '19 Jahre von der Gründung Kairos bis zum ersten Unterricht',
            items: [
              { label: 'Gründung Kairos', period: '969' },
              { label: 'Gründung von al-Azhar', period: '970' },
              { label: 'Erstes Freitagsgebet', period: '972' },
              { label: 'Erster geregelter Unterricht', period: '988', note: '35 Gelehrte' },
            ],
          },
        ],
      },
      {
        heading: 'Wie besucht man die Al-Azhar-Moschee?',
        paragraphs: [
          'Sie steht im Herzen der alten ummauerten Stadt, neben dem [[attraction:khan-el-khalili|Khan el-Khalili]]. Beide sehen Sie auf demselben Spaziergang am Ende unseres Altstadttages. Sie ist ein Ort des Gebets: Kleiden Sie sich zurückhaltend, und Ihr Guide sagt Ihnen, was Sie am Eingang erwartet.',
        ],
      },
    ],
    faq: [
      ['Wann wurde die Al-Azhar-Moschee gebaut?', 'Sie wurde 970 gegründet, ein Jahr nach Kairo.'],
      [
        'Ist al-Azhar die älteste Moschee in Kairo?',
        'Nein. Die Ibn-Tulun-Moschee, erbaut 876–879, ist etwa ein Jahrhundert älter.',
      ],
      [
        'Ist al-Azhar eine Moschee oder eine Universität?',
        'Sie begann als Moschee der neuen Stadt. 988 begann dort der geregelte Unterricht, und sie wuchs zu einem führenden Zentrum islamischer Gelehrsamkeit.',
      ],
    ],
  },

  'khan-el-khalili': {
    slug: 'khan-el-khalili',
    name: 'Khan el-Khalili',
    title: 'Khan el-Khalili: der Basar von Kairo und seine Geschichte',
    summary: `Der alte Basar von Kairo mit seinen Gassen voller Werkstätten, Läden und Cafés. ${IN_HISTORIC}`,
    body: [
      'Der Khan el-Khalili ist der alte Basar von Kairo: Gassen mit Werkstätten, Läden und Cafés im Herzen der alten ummauerten Stadt. Der Name kommt von einem einzigen Gebäude, einer Herberge für Kaufleute, die der Mamluken-Emir Dschaharkas al-Khalili zwischen 1382 und 1389 bauen ließ.',
      'Der Name überlebte das Haus. 1511 setzte Sultan al-Ghuri einen neuen Handelsbau an seine Stelle, und „Khan el-Khalili“ wurde zum Namen des ganzen Viertels.',
    ],
    facts: [
      ['Benannt nach', 'Dschaharkas al-Khalili'],
      ['Erster Khan erbaut', '1382–1389'],
      ['Neubau an derselben Stelle', '1511, durch Sultan al-Ghuri'],
      ['Lage', 'Neben al-Azhar, an der Al-Muizz-Straße'],
    ],
    sections: [
      {
        heading: 'Was sieht man im Khan el-Khalili?',
        paragraphs: [
          'Die Gassen selbst: überwölbte Steinpassagen mit Läden auf beiden Seiten, viele voller Messinglaternen. Der Basar geht von der [[attraction:al-muizz-street|Al-Muizz-Straße]] ab, der Hauptstraße der Altstadt, die etwa einen Kilometer lang zwischen den Toren Bab al-Futuh und Bab Zuweila verläuft. Gleich daneben steht [[attraction:al-azhar|die Al-Azhar-Moschee]].',
        ],
        figures: [
          {
            type: 'timeline',
            title: 'Von der Straße eines Kalifen zum Basar von heute',
            items: [
              { label: 'Herrschaft al-Muizz’, der die Straße anlegen ließ', period: '953–975' },
              { label: 'Dschaharkas al-Khalili baut seinen Khan', period: '1382–1389' },
              { label: 'Sultan al-Ghuri baut an derselben Stelle neu', period: '1511' },
              { label: 'Die Restaurierung der Al-Muizz-Straße beginnt', period: '1997' },
            ],
          },
        ],
      },
      {
        heading: 'Wie besucht man den Khan el-Khalili?',
        paragraphs: [
          'Zu Fuß, am Ende des Tages. Unsere Altstadttour endet mit Absicht hier: Nach den Kirchen, der Zitadelle und den Moscheen ist das der Ort, um langsamer zu werden.',
        ],
      },
    ],
    faq: [
      [
        'Wie alt ist der Khan el-Khalili?',
        'Der Khan, der ihm den Namen gab, entstand zwischen 1382 und 1389, vor mehr als sechs Jahrhunderten.',
      ],
      [
        'Was bedeutet Khan el-Khalili?',
        'Der Khan, also die Herberge für Kaufleute, des al-Khalili: Dschaharkas al-Khalili, der Mamluken-Emir, der sie bauen ließ.',
      ],
      [
        'Liegt der Khan el-Khalili nahe der Al-Azhar-Moschee?',
        'Ja. Der Basar liegt neben al-Azhar und geht von der Al-Muizz-Straße ab.',
      ],
    ],
  },

  'hanging-church': {
    slug: 'haengende-kirche',
    name: 'Hängende Kirche',
    title: 'Hängende Kirche in Kairo: was es drinnen zu sehen gibt',
    summary:
      'Die koptische Kirche in Alt-Kairo, über den Resten der römischen Festung gebaut, ganz in der Nähe des Koptischen Museums.',
    body: [
      'Die Hängende Kirche hängt an nichts. Sie wurde über den Resten der [[attraction:babylon-fortress|römischen Festung Babylon]] gebaut, auf deren Torhaus, sodass das Kirchenschiff über einem Durchgang liegt.',
      'Sie ist eine der Kirchen des koptischen Kairo, des ältesten Teils der Stadt, der in und um diese Festung gewachsen ist.',
    ],
    facts: [
      ['Erbaut über', 'Dem Torhaus der römischen Festung Babylon'],
      ['Decke', 'Der Arche Noah nachempfunden'],
      ['Älteste Ikone', '15. Jahrhundert'],
      ['Lage', 'Koptisches Kairo, neben der Metrostation Mar Girgis'],
    ],
    sections: [
      {
        heading: 'Worauf sollte man in der Hängenden Kirche achten?',
        paragraphs: [
          'Schauen Sie zuerst nach oben: Die Decke ist der Arche Noah nachempfunden. Dann auf die Ikonen an den Wänden. Die älteste stammt aus dem 15. Jahrhundert, die meisten anderen vom Ende des 18.',
        ],
        figures: [
          {
            type: 'steps',
            title: 'Drei Dinge, auf die Sie achten können',
            items: [
              {
                title: 'Unter Ihren Füßen',
                text: 'Das Kirchenschiff liegt über einem Durchgang der römischen Festung.',
              },
              { title: 'Über Ihnen', text: 'Eine Decke, die der Arche Noah nachempfunden ist.' },
              { title: 'An den Wänden', text: 'Ikonen, die älteste aus dem 15. Jahrhundert.' },
            ],
          },
        ],
      },
      {
        heading: 'Was gibt es noch im koptischen Kairo?',
        paragraphs: [
          '[[attraction:coptic-museum|Das Koptische Museum]] steht gleich daneben, innerhalb der Festungsmauern, und [[attraction:ben-ezra|die Ben-Esra-Synagoge]] ist nur ein paar Schritte weiter. Alle liegen neben der Metrostation Mar Girgis, und Sie gehen zu Fuß vom einen zum anderen.',
          'Hier beginnt unser Altstadttag.',
        ],
      },
    ],
    faq: [
      [
        'Warum heißt sie Hängende Kirche?',
        'Weil sie auf dem Torhaus der römischen Festung gebaut wurde und ihr Kirchenschiff deshalb über einem Durchgang liegt.',
      ],
      [
        'Wie alt sind die Ikonen in der Hängenden Kirche?',
        'Die älteste stammt aus dem 15. Jahrhundert, die meisten anderen vom Ende des 18.',
      ],
      [
        'Liegt die Hängende Kirche nahe dem Koptischen Museum?',
        'Ja. Beide stehen nebeneinander im koptischen Kairo, neben der Metrostation Mar Girgis.',
      ],
    ],
  },

  'ben-ezra': {
    slug: 'ben-esra-synagoge',
    name: 'Ben-Esra-Synagoge',
    title: 'Ben-Esra-Synagoge in Alt-Kairo: Geschichte und Besuch',
    summary: 'Die Synagoge in Alt-Kairo, am Ende des Viertels der koptischen Kirchen.',
    body: [
      'Ben Esra ist die älteste Synagoge Ägyptens. Sie steht in Alt-Kairo, ein paar Schritte von der Hängenden Kirche und dem Koptischen Museum entfernt, und ist nach Abraham ibn Esra benannt, dem jüdischen Gelehrten und Philosophen. Gebetet wird hier nicht mehr.',
      'Der heutige Bau stammt von 1889. Nach etwa einem Jahrzehnt Restaurierung wurde er 2023 wieder geöffnet.',
    ],
    facts: [
      ['Was sie ist', 'Die älteste Synagoge Ägyptens'],
      ['Benannt nach', 'Abraham ibn Esra'],
      ['Neu gebaut', '1889'],
      ['Nach der Restaurierung geöffnet', '2023'],
      ['Geöffnet', '9:00 bis 16:00 Uhr'],
    ],
    sections: [
      {
        heading: 'Was ist die Kairoer Geniza?',
        paragraphs: [
          'Eine Geniza ist ein Lagerraum für abgenutzte Schriften, die den Namen Gottes tragen und deshalb nicht einfach weggeworfen werden dürfen. Die von Ben Esra war ungewöhnlich groß: Sie hatte sich über rund 850 Jahre gefüllt.',
          '1897 wurden laut National Geographic fast 200.000 Schriftstücke zur Erforschung entnommen. Heute liegen sie in Bibliotheken auf der ganzen Welt.',
        ],
        figures: [
          {
            type: 'timeline',
            title: 'Die heutige Synagoge ist jünger als die Schriften, die sie barg',
            items: [
              { label: 'Die Synagoge wird neu gebaut', period: '1889' },
              { label: 'Die Schriftstücke werden aus dem Lagerraum geholt', period: '1897' },
              { label: 'Sie öffnet nach der Restaurierung', period: '2023' },
            ],
          },
        ],
      },
      {
        heading: 'Worauf sollte man drinnen achten?',
        paragraphs: [
          'Auf die Bima in der Mitte, das Podest, von dem aus die Gebete gelesen wurden. Und auf den Hechal, den heiligsten Teil, der die Gebetsrichtung anzeigt: Er ist mit Arabesken verziert und mit Perlmutt eingelegt, und auf ihm stehen die Zehn Gebote auf Hebräisch.',
        ],
      },
      {
        heading: 'Wie besucht man die Ben-Esra-Synagoge?',
        paragraphs: [
          'Zusammen mit [[attraction:hanging-church|der Hängenden Kirche]] und [[attraction:coptic-museum|dem Koptischen Museum]], zu Fuß. Das Ministerium für Tourismus und Altertümer nennt für die Synagoge 9:00 bis 16:00 Uhr, gelesen am 23. Dezember 2026.',
        ],
      },
    ],
    faq: [
      [
        'Wird die Ben-Esra-Synagoge noch genutzt?',
        'Nein. Das Ministerium für Tourismus und Altertümer beschreibt sie als nicht mehr genutzt; sie wird als Denkmal besucht.',
      ],
      [
        'Was ist die Kairoer Geniza?',
        'Der Lagerraum der Synagoge für alte Schriften, der sich über rund 850 Jahre füllte. Die Schriftstücke liegen heute in Bibliotheken auf der ganzen Welt.',
      ],
      ['Wann wurde die Ben-Esra-Synagoge wieder geöffnet?', '2023, nach etwa einem Jahrzehnt Restaurierung.'],
    ],
  },
};
