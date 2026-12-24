import type { GermanPlace } from '../german';

/** The three museums in the city. The facts and their sources are those of the English pages. */
export const PLACES_MUSEUMS_DE: Readonly<Record<string, GermanPlace>> = {
  'egyptian-museum': {
    slug: 'aegyptisches-museum-kairo',
    name: 'Ägyptisches Museum am Tahrir-Platz',
    title: 'Ägyptisches Museum Kairo: Öffnungszeiten und Tickets',
    summary: 'Das Ägyptische Museum an der Nordseite des Tahrir-Platzes in der Innenstadt von Kairo.',
    body: [
      'Das Ägyptische Museum am Tahrir-Platz ist das älteste archäologische Museum des Nahen Ostens. Den Bau entwarf der französische Architekt Marcel Dourgnon, der 1895 einen internationalen Wettbewerb gewann. Eröffnet wurde es am 15. November 1902.',
      'Es besitzt die größte Sammlung pharaonischer Altertümer der Welt, von der vordynastischen bis zur griechisch-römischen Zeit. Zwei berühmte Gruppen von Objekten sind ausgezogen: Die Königsmumien kamen 2021 ins Nationalmuseum der Ägyptischen Zivilisation, und die Objekte aus dem Grab des Tutanchamun sind nun gemeinsam im Großen Ägyptischen Museum zu sehen.',
    ],
    facts: [
      ['Eröffnet', '15. November 1902'],
      ['Architekt', 'Marcel Dourgnon'],
      ['Lage', 'Nordseite des Tahrir-Platzes, nahe der Metrostation Sadat'],
      ['Geöffnet', 'Täglich, 9:00 bis 17:00 Uhr'],
      ['Ticketschalter schließt', '16:00 Uhr'],
    ],
    sections: [
      {
        heading: 'Was sollte man im Ägyptischen Museum sehen?',
        paragraphs: [
          'Das Ministerium für Tourismus und Altertümer nennt unter den Meisterwerken die Narmer-Palette, die Statuen der Pyramidenbauer Cheops, Chephren und Mykerinos, die vollständigen Grabausstattungen von Juja und Tuja und von Psusennes I. sowie die Schätze von Tanis.',
          'Wer schon in Gizeh war, beginnt am besten mit den drei Statuen: Das sind die Könige, vor deren Pyramiden Sie gestanden haben.',
        ],
        figures: [
          {
            type: 'timeline',
            title: 'Vom Architektenwettbewerb zum Museum, das seine Schätze teilt',
            items: [
              { label: 'Marcel Dourgnon gewinnt den Wettbewerb', period: '1895' },
              { label: 'Grundsteinlegung', period: '1897' },
              { label: 'Das Museum öffnet', period: '1902', note: '15. November' },
              { label: 'Die Königsmumien ziehen ins Zivilisationsmuseum', period: '2021' },
              { label: 'Die Tutanchamun-Galerien öffnen in Gizeh', period: '2025' },
            ],
          },
        ],
      },
      {
        heading: 'Welche Öffnungszeiten und Tickets hat das Ägyptische Museum?',
        paragraphs: [
          'Es ist täglich von 9:00 bis 17:00 Uhr geöffnet, und der Ticketschalter schließt um 16:00 Uhr. So steht es auf der Seite des Ministeriums, gelesen am 23. Dezember 2026. Im Ramadan schließt das Museum eine Stunde früher.',
          'Die Ticketpreise richten sich nach der Staatsangehörigkeit, mit einem Tarif für Studierende, und eine Audiotour wird extra verkauft. Fotografieren mit dem Handy ist kostenlos; für Videoaufnahmen in den Galerien braucht man ein kostenpflichtiges Ticket. Die aktuellen Preise stehen auf der Seite des Ministeriums, der ersten Quelle unten.',
        ],
      },
      {
        heading: 'Ägyptisches Museum oder Großes Ägyptisches Museum?',
        paragraphs: [
          'Das sind zwei Museen an entgegengesetzten Enden der Stadt. Das Ägyptische Museum ist das historische, mitten in der Innenstadt. [[attraction:gem|Das Große Ägyptische Museum]] ist das neue neben den Pyramiden, in dem jetzt Tutanchamuns Objekte zu sehen sind.',
          'Unser Museumstag verbindet das Ägyptische Museum mit dem [[attraction:nmec|Nationalmuseum der Ägyptischen Zivilisation]], wo die Königsmumien liegen.',
        ],
      },
    ],
    faq: [
      [
        'Ist das Ägyptische Museum am Tahrir-Platz noch geöffnet?',
        'Ja. Das Ministerium für Tourismus und Altertümer führt es als täglich von 9:00 bis 17:00 Uhr geöffnet.',
      ],
      [
        'Ist die Goldmaske des Tutanchamun im Ägyptischen Museum?',
        'Nicht mehr. Die Objekte aus dem Grab des Tutanchamun, darunter die Goldmaske, sind im Großen Ägyptischen Museum in Gizeh zu sehen.',
      ],
      [
        'Sind die Königsmumien im Ägyptischen Museum?',
        'Nein. 22 Königsmumien zogen am 3. April 2021 ins Nationalmuseum der Ägyptischen Zivilisation um.',
      ],
    ],
  },

  nmec: {
    slug: 'nationalmuseum-der-aegyptischen-zivilisation',
    name: 'Nationalmuseum der Ägyptischen Zivilisation',
    title: 'Königsmumien in Kairo: das NMEC, Museum in Fustat',
    summary: 'Das Museum in Fustat in Alt-Kairo, das der ganzen ägyptischen Zivilisation gewidmet ist.',
    body: [
      'Das Nationalmuseum der Ägyptischen Zivilisation (NMEC) in Fustat in Alt-Kairo erzählt die ganze Geschichte Ägyptens in einem Haus, von der Vorgeschichte bis heute. Das Ministerium für Tourismus und Altertümer beschreibt es als das erste Museum seiner Art in Ägypten und der arabischen Welt.',
      'Die meisten kommen wegen eines Saals: der Königsmumien. 22 von ihnen, 18 Könige und 4 Königinnen, wurden am 3. April 2021 aus dem Ägyptischen Museum am Tahrir-Platz hierhergebracht, in einem Zug durch Kairo, der als „Goldene Parade der Pharaonen“ bekannt wurde.',
    ],
    facts: [
      ['Lage', 'Fustat, Alt-Kairo'],
      ['Eingeweiht', '3. April 2021'],
      ['Königsmumien', '22 zogen hierher: 18 Könige und 4 Königinnen'],
      ['Geöffnet', 'Täglich, 9:00 bis 17:00 Uhr'],
      ['Ticketschalter schließt', '16:00 Uhr'],
      ['Nächste Metro', 'El-Malek El-Saleh'],
    ],
    sections: [
      {
        heading: 'Was sieht man im Museum der Ägyptischen Zivilisation?',
        paragraphs: [
          'Die Haupthalle umfasst die ägyptische Zivilisation von der Vorgeschichte bis heute. Darunter liegt der Saal der Königsmumien, zu dem vom Eingang der Haupthalle eine Treppe hinabführt. Er öffnete am 18. April 2021 mit 20 ausgestellten Mumien und erklärt auch die Mumifizierung und den Glauben dahinter.',
        ],
        figures: [
          {
            type: 'stats',
            title: '22 Königsmumien zogen gemeinsam durch Kairo',
            items: [
              { value: '22', label: 'Königsmumien zogen 2021 hierher' },
              { value: '18', label: 'Könige' },
              { value: '4', label: 'Königinnen' },
            ],
          },
        ],
      },
      {
        heading: 'Welche Öffnungszeiten hat das NMEC?',
        paragraphs: [
          'Täglich von 9:00 bis 17:00 Uhr, der Ticketschalter schließt um 16:00 Uhr. Die Seite des Ministeriums, gelesen am 23. Dezember 2026, nennt außerdem eine Abendöffnung von 18:00 bis 21:00 Uhr mit Schalterschluss um 20:00 Uhr. Sie steht unter Freitag; bestätigen Sie den Tag, bevor Sie einen Abendbesuch planen. Im Ramadan schließt das Museum um 16:00 Uhr.',
          'Kinder unter 6 Jahren haben freien Eintritt. Große Taschen kommen in die Garderobe, Blitz und Stativ sind nicht erlaubt. Die Preise richten sich nach der Staatsangehörigkeit; der aktuelle Stand steht auf der Seite des Ministeriums, der ersten Quelle unten.',
        ],
      },
      {
        heading: 'Wie passt es zu den anderen Museen?',
        paragraphs: [
          'Es gibt den Überblick. [[attraction:egyptian-museum|Das Ägyptische Museum am Tahrir-Platz]] und [[attraction:gem|das Große Ägyptische Museum]] gehen in die Tiefe des alten Ägypten; dieses Museum zeigt die ganze Linie der ägyptischen Geschichte und dann die Mumien. Unser Museumstag verbindet es mit dem Ägyptischen Museum.',
        ],
      },
    ],
    faq: [
      [
        'Wo sind die Königsmumien in Kairo?',
        'Im Saal der Königsmumien des Nationalmuseums der Ägyptischen Zivilisation in Fustat. Sie kamen im April 2021 aus dem Ägyptischen Museum dorthin.',
      ],
      [
        'Wie viele Königsmumien sind im NMEC?',
        '22 zogen 2021 in das Museum um: 18 Könige und 4 Königinnen. Bei der Eröffnung des Saals waren 20 ausgestellt.',
      ],
      [
        'Ist das NMEC dasselbe wie das Große Ägyptische Museum?',
        'Nein. Das NMEC liegt in Fustat in Alt-Kairo, das Große Ägyptische Museum neben den Pyramiden von Gizeh.',
      ],
    ],
  },

  'coptic-museum': {
    slug: 'koptisches-museum',
    name: 'Koptisches Museum',
    title: 'Koptisches Museum in Kairo: Sammlung, Zeiten, Tickets',
    summary:
      'Das Museum für koptische Altertümer innerhalb der Mauern der Festung Babylon in Alt-Kairo, gegründet 1910.',
    body: [
      'Das Koptische Museum besitzt die größte Sammlung koptischer Kunst- und Gebrauchsgegenstände der Welt, rund 16.000 Stücke. Es steht innerhalb der Mauern der [[attraction:babylon-fortress|römischen Festung Babylon]] in Alt-Kairo, zwischen den ältesten Kirchen der Stadt.',
      'Marcus Simaika Pascha begann den Bau 1908 mit Zustimmung von Papst Kyrill V., und am 14. März 1910 öffnete das Museum. Bis 1931 gehörte es dem koptischen Patriarchat, dann wurde es Staatseigentum.',
    ],
    facts: [
      ['Eröffnet', '14. März 1910'],
      ['Gründer', 'Marcus Simaika Pascha'],
      ['Sammlung', 'Rund 16.000 Stücke'],
      ['Säle', '26, dazu einer für die Kirchen von Alt-Kairo'],
      ['Geöffnet', 'Täglich, 9:00 bis 16:30 Uhr'],
      ['Ticketschalter schließt', '16:00 Uhr'],
    ],
    sections: [
      {
        heading: 'Worauf sollte man im Koptischen Museum achten?',
        paragraphs: [
          'Auf das Gebäude ebenso wie auf die Vitrinen. Simaika baute den alten Flügel mit Teilen aus älteren Häusern: Holzdecken, Maschrabiyya-Gitter, Marmorsäulen und Mosaiken. Ein neuer Flügel im selben Stil öffnete 1947.',
          'Das Museum hat 26 Säle und einen weiteren für Stücke aus den Kirchen von Alt-Kairo. Zu den bekanntesten Objekten zählt eine Steinkanzel aus dem 6. Jahrhundert, aus dem Jeremiaskloster in [[attraction:saqqara|Sakkara]].',
        ],
        figures: [
          {
            type: 'timeline',
            title: 'Von der privaten Idee zum Staatsmuseum mit zwei Flügeln',
            items: [
              { label: 'Simaika Pascha beginnt den Bau', period: '1908' },
              { label: 'Das Museum öffnet', period: '1910', note: '14. März' },
              { label: 'Es wird Staatseigentum', period: '1931' },
              { label: 'Der neue Flügel öffnet', period: '1947' },
            ],
          },
        ],
      },
      {
        heading: 'Welche Öffnungszeiten und Tickets hat das Koptische Museum?',
        paragraphs: [
          'Die Besucherseite des Museums nennt täglich 9:00 bis 16:30 Uhr, mit Schalterschluss um 16:00 Uhr. Eine andere Seite des Ministeriums gibt 17:00 Uhr als Schließzeit an. Seien Sie deshalb spätestens um 16:00 Uhr da. Im Ramadan schließt es um 15:00 Uhr. Gelesen am 23. Dezember 2026.',
          'Es liegt neben der Metrostation Mar Girgis. Die Ticketpreise richten sich nach der Staatsangehörigkeit, mit einem Tarif für Studierende; den aktuellen Stand zeigt die Besucherseite, die erste Quelle unten.',
        ],
      },
      {
        heading: 'Wie besucht man es?',
        paragraphs: [
          'Zusammen mit [[attraction:hanging-church|der Hängenden Kirche]] und [[attraction:ben-ezra|der Ben-Esra-Synagoge]], zu Fuß, am Anfang unseres Altstadttages. Drei Religionen teilen sich diese Ecke der Stadt.',
        ],
      },
    ],
    faq: [
      [
        'Wann wurde das Koptische Museum eröffnet?',
        'Am 14. März 1910. Marcus Simaika Pascha hatte den Bau 1908 begonnen.',
      ],
      [
        'Was ist im Koptischen Museum zu sehen?',
        'Rund 16.000 Stücke, die größte Sammlung koptischer Kunst- und Gebrauchsgegenstände der Welt, in 26 Sälen.',
      ],
      ['Wie kommt man zum Koptischen Museum?', 'Es liegt in Alt-Kairo, neben der Metrostation Mar Girgis.'],
    ],
  },
};
