import type { GermanPlace } from '../german';

const IN_MEMPHIS = 'Teil der UNESCO-Welterbestätte „Memphis und seine Totenstadt“.';

/** The pyramid sites and the museum beside them. The facts and their sources are those of the English pages. */
export const PLACES_GIZA_DE: Readonly<Record<string, GermanPlace>> = {
  'giza-pyramids': {
    slug: 'pyramiden-von-gizeh',
    name: 'Pyramiden von Gizeh',
    title: 'Pyramiden von Gizeh: Tickets, Öffnungszeiten, Tipps',
    summary: `Die drei großen Pyramiden auf dem Plateau von Gizeh, westlich von Kairo. ${IN_MEMPHIS}`,
    body: [
      'Drei Könige einer Familie bauten hier: Cheops, sein Sohn Chephren und sein Enkel Mykerinos. Die Cheops-Pyramide ist die älteste und größte, ursprünglich 146,5 Meter (481 Fuß) hoch. Die des Chephren ist rund drei Meter niedriger, steht aber auf höherem Grund, und die des Mykerinos erreicht nicht einmal die halbe Höhe der beiden anderen.',
      'Alle fotografieren die Pyramiden, doch jede war die Mitte einer größeren Anlage. Das ägyptische Ministerium für Tourismus und Altertümer zählt auf, was zur Pyramide eines Königs gehörte: kleinere Pyramiden für Königinnen, eine Nebenpyramide als zweites, symbolisches Grab, Mastaba-Gräber für Familie und Adel, Gruben für Boote und zwei Tempel, die ein Aufweg verband.',
    ],
    facts: [
      ['Erbaut für', 'Cheops, Chephren und Mykerinos'],
      ['Die höchste', 'Cheops-Pyramide, ursprünglich 146,5 m (481 Fuß)'],
      ['Geöffnet', 'Täglich'],
      ['Ticket', 'Geländeticket; das Innere einer Pyramide kostet extra'],
      ['Welterbe', 'Seit 1979 auf der Liste der UNESCO'],
    ],
    sections: [
      {
        heading: 'Was sieht man auf dem Plateau von Gizeh?',
        paragraphs: [
          'Beginnen Sie bei den Spitzen. Die Chephren-Pyramide trägt oben noch eine Kappe ihrer glatten Verkleidung; die größte Pyramide ohne diese Kappe ist die des Cheops, und die kleine gehört Mykerinos.',
          'Unterhalb liegt [[attraction:sphinx|die Große Sphinx]], aus dem Fels des Plateaus gehauen, und neben dem Plateau steht [[attraction:gem|das Große Ägyptische Museum]].',
        ],
        figures: [
          {
            type: 'silhouettes',
            title: 'Cheops und Chephren trennen drei Meter, Mykerinos ist nicht halb so hoch',
            unit: 'm',
            items: [
              { label: 'Cheops', value: 147 },
              { label: 'Chephren', value: 144 },
              { label: 'Mykerinos', value: 66 },
            ],
          },
        ],
      },
      {
        heading: 'Was deckt das Ticket für die Pyramiden von Gizeh ab?',
        paragraphs: [
          'Mit dem Geländeticket kommen Sie auf das Plateau. Hineingehen kostet extra: Das Ministerium nennt die Cheops-, die Chephren- und die Mykerinos-Pyramide, das Grab der Meresanch III. und den Friedhof der Arbeiter als Orte, die das Geländeticket nicht abdeckt. Für jeden gibt es ein eigenes Ticket, zusätzlich zum Geländeticket.',
          'Die Preise richten sich nach der Staatsangehörigkeit, mit einem Tarif für Studierende, und sie ändern sich. Deshalb schreiben wir sie hier nicht ab: Die Seite des Ministeriums, der erste Link in den Quellen unten, zeigt den aktuellen Stand. Fahrzeuge zahlen ein eigenes Parkticket.',
        ],
        figures: [
          {
            type: 'table',
            title: 'Ein Ticket für das Plateau, eines mehr für jeden Ort, den Sie betreten',
            columns: ['Ort', 'Nötiges Ticket'],
            rows: [
              ['Das Plateau und die Pyramiden von außen', 'Geländeticket'],
              ['In der Cheops-Pyramide', 'Eigenes Ticket, zusätzlich zum Geländeticket'],
              ['In der Chephren-Pyramide', 'Eigenes Ticket, zusätzlich zum Geländeticket'],
              ['In der Mykerinos-Pyramide', 'Eigenes Ticket, zusätzlich zum Geländeticket'],
              ['Grab der Meresanch III.', 'Eigenes Ticket, zusätzlich zum Geländeticket'],
              ['Friedhof der Arbeiter', 'Eigenes Ticket, zusätzlich zum Geländeticket'],
            ],
          },
        ],
      },
      {
        heading: 'Wann haben die Pyramiden von Gizeh geöffnet?',
        paragraphs: [
          'Jeden Tag. Die Seiten des Ministeriums, gelesen am 23. Dezember 2026, nennen zwei verschiedene Zeiten: 7:00 bis 17:00 Uhr und 8:00 bis 16:00 Uhr. Wer zwischen 8:00 und 16:00 Uhr auf dem Plateau ist, liegt in beiden Fällen richtig.',
          'An unserem Tag in Gizeh kommt das Plateau am Vormittag und das Museum nach dem Mittagessen.',
        ],
      },
    ],
    faq: [
      [
        'Kann man in die Pyramiden von Gizeh hineingehen?',
        'Ja, mit einem eigenen Ticket für jede Pyramide, zusätzlich zum Geländeticket. Das Geländeticket allein gilt für das Plateau, nicht für das Innere der Pyramiden.',
      ],
      [
        'Sind die Pyramiden von Gizeh jeden Tag geöffnet?',
        'Ja. Das Ministerium für Tourismus und Altertümer führt das Plateau von Gizeh als an sieben Tagen in der Woche geöffnet.',
      ],
      [
        'Wie viele Pyramiden stehen in Gizeh?',
        'Drei große, erbaut für Cheops, Chephren und Mykerinos, und daneben kleinere Pyramiden für Königinnen.',
      ],
    ],
  },

  sphinx: {
    slug: 'grosse-sphinx-von-gizeh',
    name: 'Große Sphinx von Gizeh',
    title: 'Große Sphinx von Gizeh: Größe, Alter und Besuch',
    summary: `Die Sphinx liegt unterhalb der Pyramiden auf dem Plateau von Gizeh. ${IN_MEMPHIS}`,
    body: [
      'Die Große Sphinx ist ein Löwe mit dem Kopf eines Königs, 73,5 Meter lang und 20 Meter hoch. Gebaut wurde sie nicht: Zum großen Teil wurde sie direkt aus dem Kalkstein des Plateaus von Gizeh geschlagen und dann mit Kalksteinblöcken vollendet.',
      'Die meisten Archäologen schreiben sie König Chephren zu, denn sie gehört zur selben Grabanlage wie seine Pyramide, die hinter ihr steht. Das Metropolitan Museum of Art datiert seine Herrschaft auf etwa 2520–2494 v. Chr. Damit ist die Sphinx rund 4.500 Jahre alt.',
    ],
    facts: [
      ['Länge', '73,5 Meter'],
      ['Höhe', '20 Meter'],
      ['Entstanden für', 'König Chephren, nach Ansicht der meisten Archäologen'],
      ['Alter', 'Rund 4.500 Jahre'],
      ['Material', 'Der Kalkstein des Plateaus'],
    ],
    sections: [
      {
        heading: 'Wie groß ist die Große Sphinx?',
        paragraphs: [
          'Vom Sockel bis zum Scheitel misst die Sphinx 20 Meter, und sie ist mehr als dreimal so lang. Archäologen vermuten, dass der Fels freigelegt wurde, als Arbeiter Steine für die Tempel in der Nähe brachen.',
        ],
        figures: [
          {
            type: 'stats',
            title: 'Die Sphinx ist mehr als dreimal so lang wie hoch',
            items: [
              { value: '73,5 m', label: 'Länge' },
              { value: '20 m', label: 'Höhe' },
            ],
          },
        ],
      },
      {
        heading: 'Was ist die Tafel zwischen den Tatzen der Sphinx?',
        paragraphs: [
          'Das ist die Traumstele, eine Granittafel von König Thutmosis IV., der etwa von 1400 bis 1390 v. Chr. herrschte. Damals war die Sphinx schon mehr als tausend Jahre alt und größtenteils vom Sand begraben. Die Inschrift erzählt von einem Traum: Die Sphinx verspricht dem jungen Prinzen den Thron, wenn er den Sand wegräumt.',
          'Spätere Ägypter gaben ihr einen eigenen Namen: Hor-em-achet, „Horus im Horizont“.',
        ],
        figures: [
          {
            type: 'timeline',
            title: 'Mehr als tausend Jahre liegen zwischen der Sphinx und der Stele zwischen ihren Tatzen',
            items: [
              { label: 'Herrschaft des Chephren', period: 'um 2520–2494 v. Chr.', note: 'Die Sphinx entsteht' },
              {
                label: 'Herrschaft Thutmosis’ IV.',
                period: 'um 1400–1390 v. Chr.',
                note: 'Die Traumstele wird aufgestellt',
              },
            ],
          },
        ],
      },
      {
        heading: 'Braucht man für die Sphinx ein eigenes Ticket?',
        paragraphs: [
          'Nein. Die Sphinx liegt auf dem Plateau von Gizeh, unterhalb der Pyramiden, und gehört nicht zu den Orten, für die das Ministerium für Tourismus und Altertümer ein eigenes Ticket nennt. Sie brauchen das Geländeticket für das Plateau; was es abdeckt, steht auf der Seite [[attraction:giza-pyramids|Pyramiden von Gizeh]].',
        ],
      },
      {
        heading: 'Wann kommt die Sphinx an unserem Tag an die Reihe?',
        paragraphs: [
          'Nach den drei Pyramiden. Sie gehen vom Plateau zur Sphinx hinunter, die vor der Chephren-Pyramide liegt, und machen dann Mittagspause, bevor es ins Große Ägyptische Museum geht.',
        ],
      },
    ],
    faq: [
      ['Wie groß ist die Große Sphinx?', 'Sie ist 73,5 Meter lang und 20 Meter hoch.'],
      [
        'Wie alt ist die Sphinx?',
        'Rund 4.500 Jahre, wenn sie für König Chephren entstand, wie die meisten Archäologen annehmen.',
      ],
      [
        'Was steht zwischen den Tatzen der Sphinx?',
        'Die Traumstele, eine Granittafel, die König Thutmosis IV. mehr als tausend Jahre nach der Entstehung der Sphinx aufstellen ließ.',
      ],
    ],
  },

  gem: {
    slug: 'grosses-aegyptisches-museum',
    name: 'Großes Ägyptisches Museum',
    title: 'Großes Ägyptisches Museum: Tickets und Öffnungszeiten',
    summary:
      'Das Museum der altägyptischen Zivilisation bei den Pyramiden von Gizeh, mit den Tutanchamun-Galerien und dem Museum der Cheops-Boote.',
    body: [
      'Das Große Ägyptische Museum (GEM) steht neben den Pyramiden von Gizeh und ist seit November 2025 vollständig geöffnet. Es nennt sich selbst das größte Museum der Welt, das einer einzigen Zivilisation gewidmet ist.',
      'Ein Eintrittsticket gilt für die Tutanchamun-Galerien, die zwölf Hauptgalerien, die Große Halle, die Große Treppe, das Museum der Cheops-Boote und die Gärten draußen.',
    ],
    facts: [
      ['Lage', 'Neben den Pyramiden von Gizeh'],
      ['Vollständig geöffnet seit', 'November 2025'],
      ['Galerien öffnen', 'Um 9:00 Uhr, täglich'],
      ['Lange Abende', 'Mittwoch und Samstag, bis 21:00 Uhr'],
      ['Letzter Einlass', 'Eine Stunde, bevor die Galerien schließen'],
      ['Tutanchamun-Galerien', 'Mehr als 5.000 Objekte'],
    ],
    sections: [
      {
        heading: 'Was gibt es im Großen Ägyptischen Museum zu sehen?',
        paragraphs: [
          'In dieser Reihenfolge begegnet Ihnen das Museum: draußen der Hängende Obelisk, dann die Große Halle mit dem stehenden Koloss Ramses’ II., die Große Treppe mit ihren großen Statuen, an deren oberem Ende die Hauptgalerien und schließlich die Tutanchamun-Galerien, die die Objekte aus seinem Grab gemeinsam zeigen. Das Museum der Cheops-Boote ist ein eigenes Gebäude auf der Rückseite.',
        ],
        figures: [
          {
            type: 'steps',
            title: 'Das Museum in der Reihenfolge, in der Sie es erleben',
            items: [
              { title: 'Hängender Obelisk', text: 'Draußen, vor dem Eingang.' },
              { title: 'Große Halle', text: 'Das Atrium mit dem stehenden Koloss Ramses’ II.' },
              { title: 'Große Treppe', text: 'Gesäumt von großen Statuen, mit Blick zu den Pyramiden.' },
              { title: 'Hauptgalerien', text: 'Zwölf Galerien, zu erreichen vom oberen Ende der Treppe.' },
              { title: 'Tutanchamun-Galerien', text: 'Die Objekte aus seinem Grab, gemeinsam gezeigt.' },
              { title: 'Museum der Cheops-Boote', text: 'Ein eigenes Gebäude auf der Rückseite.' },
            ],
          },
        ],
      },
      {
        heading: 'Welche Öffnungszeiten hat das Große Ägyptische Museum?',
        paragraphs: [
          'Die Galerien öffnen täglich um 9:00 Uhr und schließen um 18:00 Uhr, mittwochs und samstags erst um 21:00 Uhr. Letzter Einlass ist eine Stunde, bevor die Galerien schließen. So stand es am 23. Dezember 2026 auf der offiziellen Ticketseite des Museums.',
        ],
        figures: [
          {
            type: 'week',
            title: 'Die Zeiten der Galerien in der Woche',
            caption: 'Mittwoch und Samstag sind die langen Tage.',
            items: [
              { day: 'Sonntag', hours: '9:00 – 18:00' },
              { day: 'Montag', hours: '9:00 – 18:00' },
              { day: 'Dienstag', hours: '9:00 – 18:00' },
              { day: 'Mittwoch', hours: '9:00 – 21:00', late: true, note: 'Langer Abend' },
              { day: 'Donnerstag', hours: '9:00 – 18:00' },
              { day: 'Freitag', hours: '9:00 – 18:00' },
              { day: 'Samstag', hours: '9:00 – 21:00', late: true, note: 'Langer Abend' },
            ],
          },
        ],
      },
      {
        heading: 'Wie funktionieren die Tickets für das Große Ägyptische Museum?',
        paragraphs: [
          'Sie buchen Datum und Einlasszeit auf der offiziellen Ticketseite des Museums, nach Angaben des Museums die einzige offizielle Verkaufsstelle. Ein Ticket gilt für einen Einlass und wird nach dem Kauf weder erstattet noch umgetauscht.',
          'Der Preis hängt von Staatsangehörigkeit und Alter ab, und die Ticketseite zeigt ihn für Ihre Gruppe an. Deshalb schreiben wir ihn hier nicht ab.',
        ],
      },
    ],
    faq: [
      [
        'Ist das Große Ägyptische Museum schon geöffnet?',
        'Ja, seit November 2025 vollständig. Die Galerien sind täglich von 9:00 bis 18:00 Uhr offen, mittwochs und samstags bis 21:00 Uhr.',
      ],
      [
        'Wie viel Zeit braucht man im Großen Ägyptischen Museum?',
        'Mehr, als die meisten einplanen. Autoren, die die Sammlung kennen, berichten von zwei oder drei ganzen Tagen, ohne fertig zu werden. Mit einem halben Tag wählen Sie am besten vorher aus, was Ihnen wichtig ist.',
      ],
      [
        'Liegt das Große Ägyptische Museum neben den Pyramiden?',
        'Ja. Es steht neben dem Plateau von Gizeh, und unsere Gizeh-Tour besucht beides am selben Tag.',
      ],
    ],
  },

  saqqara: {
    slug: 'sakkara',
    name: 'Sakkara',
    title: 'Sakkara: Stufenpyramide, Gräber und Tipps zum Besuch',
    summary: `Die Totenstadt südlich von Gizeh, bekannt für die Stufenpyramide. ${IN_MEMPHIS}`,
    body: [
      'Sakkara ist einer der Hauptfriedhöfe des alten Memphis, etwa 40 km südwestlich von Kairo. Hier wurden Könige und Adlige seit den ersten Dynastien Ägyptens bestattet, und hier steht die erste Pyramide des Landes: die Stufenpyramide des Djoser, vor rund 4.700 Jahren erbaut.',
      'Der Name kommt wahrscheinlich von Sokar, dem Gott dieser Totenstadt.',
    ],
    facts: [
      ['Lage', 'Etwa 40 km südwestlich von Kairo'],
      ['Bekannt für', 'Die Stufenpyramide des Djoser, Ägyptens erste Pyramide'],
      ['Außerdem hier', 'Das Serapeum, Gräber von Adligen, das Imhotep-Museum'],
      ['Geöffnet', '8:00 bis 16:00 Uhr'],
      ['Welterbe', 'Teil von „Memphis und seine Totenstadt“'],
    ],
    sections: [
      {
        heading: 'Was sieht man in Sakkara?',
        paragraphs: [
          'Zuerst [[attraction:step-pyramid|die Stufenpyramide des Djoser]] und den ummauerten Bezirk um sie herum, den das Ministerium für Tourismus und Altertümer als ältesten Steinbau der alten Welt beschreibt. An seiner Südwestecke liegt das Südgrab, entdeckt 1928.',
          'Die Pyramide des Unas, eines späteren Königs, enthält die ältesten Texte, die in eine Grabkammer gemeißelt wurden: die Pyramidentexte, die den König im Jenseits schützen sollten. Rings um die Pyramiden liegen die verzierten Gräber von Adligen des Alten Reiches, etwa das des Mereruka, und Gräber späterer Zeiten. Eines entstand für Haremhab, der nie darin bestattet wurde: Er ließ sich später ein anderes im Tal der Könige bauen.',
          'Das Serapeum gleicht nichts anderem auf dem Gelände: unterirdische Galerien, in denen die heiligen Apis-Stiere bestattet wurden, von der 18. Dynastie bis in die Zeit der Ptolemäer. Das Imhotep-Museum, benannt nach dem Mann, der den Bau der Stufenpyramide leitete, zeigt Funde aus Sakkara in sechs Sälen.',
        ],
        figures: [
          {
            type: 'steps',
            title: 'Sakkara in sechs Stationen',
            items: [
              { title: 'Bezirk der Stufenpyramide', text: 'Ägyptens erste Pyramide, in ihrem ummauerten Bezirk.' },
              { title: 'Südgrab', text: 'An der Südwestecke des Bezirks. Entdeckt 1928.' },
              { title: 'Pyramide des Unas', text: 'Die ältesten Texte in einer Grabkammer.' },
              { title: 'Gräber der Adligen', text: 'Verzierte Gräber des Alten Reiches, etwa das des Mereruka.' },
              { title: 'Serapeum', text: 'Unterirdische Galerien für die heiligen Apis-Stiere.' },
              { title: 'Imhotep-Museum', text: 'Sechs Säle mit Funden vom Gelände.' },
            ],
          },
        ],
      },
      {
        heading: 'Was deckt das Ticket für Sakkara ab?',
        paragraphs: [
          'Das Geländeticket gilt für das Gebiet. Eigene Tickets nennt das Ministerium für das Innere der Djoser-Pyramide, das Südgrab, das Serapeum, das Grab des Mereruka sowie für die Gräber der Adligen und des Neuen Reiches.',
          'Außerdem gibt es ein Sammelticket für das Gelände, das Imhotep-Museum, die Gräber der Adligen, die Gräber des Neuen Reiches und die Gräber des Mereruka und des Mehu. Das Innere der Stufenpyramide, das Südgrab und das Serapeum stehen nicht auf seiner Liste.',
          'Die Preise unterscheiden sich nach Staatsangehörigkeit und ändern sich. Wir verlinken sie, statt sie abzuschreiben: Die Sakkara-Seite des Ministeriums ist die erste Quelle unten. Als Öffnungszeit nennt sie 8:00 bis 16:00 Uhr, gelesen am 23. Dezember 2026.',
        ],
        figures: [
          {
            type: 'table',
            title: 'Drei Arten von Tickets in Sakkara',
            columns: ['Ticket', 'Gilt für'],
            rows: [
              ['Geländeticket', 'Das Gebiet von Sakkara'],
              [
                'Sammelticket',
                'Gelände, Imhotep-Museum, Gräber der Adligen, Gräber des Neuen Reiches, Gräber des Mereruka und des Mehu',
              ],
              ['Eigene Tickets', 'Das Innere der Djoser-Pyramide; das Südgrab; das Serapeum'],
            ],
          },
        ],
      },
      {
        heading: 'Wie besucht man Sakkara am besten?',
        paragraphs: [
          'Zusammen mit [[attraction:dahshur|Dahschur]] und [[attraction:memphis|Memphis]], an einem Tag südlich von Gizeh. Wer die Pyramiden in der Reihenfolge ihrer Entstehung sieht, versteht die Cheops-Pyramide besser, wenn er vor ihr steht.',
        ],
      },
    ],
    faq: [
      [
        'Wofür ist Sakkara bekannt?',
        'Für die Stufenpyramide des Djoser, die erste Pyramide Ägyptens, vor rund 4.700 Jahren erbaut; für die verzierten Gräber der Adligen; und für das Serapeum, in dem die heiligen Apis-Stiere bestattet wurden.',
      ],
      [
        'Kann man in die Stufenpyramide hineingehen?',
        'Das Ministerium für Tourismus und Altertümer verkauft für die Djoser-Pyramide ein eigenes Ticket, zusätzlich zum Geländeticket.',
      ],
      [
        'Wie weit ist Sakkara von Kairo entfernt?',
        'Etwa 40 km in südwestlicher Richtung, nach Angaben des Ministeriums für Tourismus und Altertümer.',
      ],
    ],
  },

  dahshur: {
    slug: 'dahschur',
    name: 'Dahschur',
    title: 'Dahschur: die Knickpyramide und die Rote Pyramide',
    summary: `Das südliche Ende der Pyramidenfelder, mit der Knickpyramide und der Roten Pyramide. ${IN_MEMPHIS}`,
    body: [
      'In Dahschur wurde die Pyramide zur Pyramide. König Snofru, der etwa von 2575 bis 2551 v. Chr. herrschte, baute hier, am südlichen Ende der Pyramidenfelder, die ersten Pyramiden mit glatten Seiten.',
      'Zwei sind zu sehen. [[attraction:bent-pyramid|Die Knickpyramide]] heißt so, weil sich die Neigung ihrer Seiten auf dem Weg nach oben ändert. [[attraction:red-pyramid|Die Rote Pyramide]], benannt nach der Farbe ihres Steins, gilt als die erste, die von Anfang an als echte Pyramide geplant war.',
    ],
    facts: [
      ['Bauherr', 'König Snofru'],
      ['Seine Herrschaft', 'Etwa 2575–2551 v. Chr.'],
      ['Pyramiden', 'Die Knickpyramide und die Rote Pyramide'],
      ['Lage', 'Am südlichen Ende der Pyramidenfelder'],
      ['Welterbe', 'Teil von „Memphis und seine Totenstadt“'],
    ],
    sections: [
      {
        heading: 'Warum ist Dahschur wichtig?',
        paragraphs: [
          'Weil es zwischen den beiden Pyramiden steht, die jeder kennt. Davor kam die Stufenpyramide in Sakkara, in sechs Stufen gebaut. Danach kam die Große Pyramide in Gizeh, gebaut für Cheops, dessen Herrschaft in dem Jahr begann, in dem Snofrus endete.',
          'Knickpyramide, Rote Pyramide und Cheops-Pyramide gehören also zu zwei Herrschaften, die direkt aufeinander folgen. In Dahschur sehen Sie den Baumeistern dabei zu, wie sie die Form finden.',
        ],
        figures: [
          {
            type: 'steps',
            title: 'Fünf Stufen vom flachen Grab bis zur Cheops-Pyramide',
            items: [
              { title: 'Mastaba', text: 'Ein flaches, rechteckiges Grab.' },
              { title: 'Stufenpyramide, Sakkara', text: 'Sechs Stufen, gebaut für Djoser. Die erste Pyramide.' },
              { title: 'Knickpyramide, Dahschur', text: 'Glatte Seiten, deren Neigung sich nach oben hin ändert.' },
              { title: 'Rote Pyramide, Dahschur', text: 'Von Anfang an als echte Pyramide geplant.' },
              { title: 'Cheops-Pyramide, Gizeh', text: 'Gebaut für Cheops, Snofrus Nachfolger.' },
            ],
          },
        ],
      },
      {
        heading: 'Wie besucht man Dahschur?',
        paragraphs: [
          'Zusammen mit [[attraction:saqqara|Sakkara]], das am selben Wüstenrand liegt, und [[attraction:memphis|Memphis]]. Unser Tag auf den Pyramidenfeldern verbindet alle drei. Wenn Sie danach in Gizeh stehen, haben Sie gesehen, wie die Form entstanden ist.',
        ],
        figures: [
          {
            type: 'timeline',
            title: 'Zwei Herrschaften führten die Pyramide von Dahschur nach Gizeh',
            items: [
              { label: 'Snofru', period: 'um 2575–2551 v. Chr.', note: 'Knickpyramide und Rote Pyramide, Dahschur' },
              { label: 'Cheops', period: 'um 2551–2528 v. Chr.', note: 'Cheops-Pyramide, Gizeh' },
            ],
          },
        ],
      },
    ],
    faq: [
      ['Was gibt es in Dahschur?', 'Zwei Pyramiden des Königs Snofru: die Knickpyramide und die Rote Pyramide.'],
      [
        'Ist Dahschur älter als Gizeh?',
        'Ja. Snofru baute in Dahschur, und sein Nachfolger Cheops baute die Große Pyramide in Gizeh.',
      ],
      [
        'Kann man Dahschur und Sakkara am selben Tag sehen?',
        'Ja. Beide liegen südlich von Gizeh am selben Wüstenrand und werden zusammen besucht.',
      ],
    ],
  },

  memphis: {
    slug: 'memphis',
    name: 'Memphis',
    title: 'Memphis in Ägypten: Freilichtmuseum in Mit Rahina',
    summary: `Der Ort der Hauptstadt des alten Ägypten, heute ein Freilichtmuseum in Mit Rahina. ${IN_MEMPHIS}`,
    body: [
      'Memphis war eine Hauptstadt des alten Ägypten, und Sakkara war einer ihrer Hauptfriedhöfe. Über der Erde ist von der Stadt wenig geblieben: Was Sie heute besuchen, ist ein Freilichtmuseum im Dorf Mit Rahina.',
      'Das Museum ist um ein einziges Objekt herum gebaut, eine liegende Kolossalstatue Ramses’ II. aus Kalkstein.',
    ],
    facts: [
      ['Was es war', 'Eine Hauptstadt des alten Ägypten'],
      ['Heute', 'Ein Freilichtmuseum in Mit Rahina'],
      ['Hauptstück', 'Ein liegender Kalksteinkoloss Ramses’ II.'],
      ['Außerdem hier', 'Eine Alabastersphinx aus dem Neuen Reich'],
      ['Gott der Stadt', 'Ptah'],
      ['Welterbe', 'Seit 1979 auf der Liste der UNESCO'],
    ],
    sections: [
      {
        heading: 'Was sieht man in Memphis?',
        paragraphs: [
          'Zuerst den liegenden Koloss. Dann im Garten ringsum eine Alabastersphinx aus dem Neuen Reich, weitere Statuen Ramses’ II. und die riesigen Steintische, auf denen die heiligen Apis-Stiere mumifiziert wurden, bevor man sie im Serapeum in Sakkara beisetzte.',
          'Memphis war der Kultort des Gottes Ptah, und die Apis-Stiere wurden mit ihm verbunden. Deshalb versteht man das Serapeum besser, wenn man hier gewesen ist.',
        ],
        figures: [
          {
            type: 'steps',
            title: 'Drei Dinge, die Sie in Mit Rahina sehen',
            items: [
              { title: 'Der liegende Koloss', text: 'Ramses II. aus Kalkstein. Das Museum ist um ihn herum gebaut.' },
              { title: 'Die Alabastersphinx', text: 'Aus dem Neuen Reich, im Garten.' },
              { title: 'Die Balsamierungstische', text: 'Steintische, auf denen die Apis-Stiere mumifiziert wurden.' },
            ],
          },
        ],
      },
      {
        heading: 'Was verbindet Memphis mit dem Großen Ägyptischen Museum?',
        paragraphs: [
          'Eine Statue. Die Geschichte des stehenden Kolosses Ramses’ II. in der Großen Halle des [[attraction:gem|Großen Ägyptischen Museums]] begann hier: Er wurde im 13. Jahrhundert v. Chr. aus den Steinbrüchen von Assuan zum Ptah-Tempel in Memphis gebracht.',
          'In der Neuzeit stand er auf dem Ramses-Platz in Kairo, bis er 2006 auf das Gelände des Museums in Gizeh umzog.',
        ],
      },
      {
        heading: 'Wie besucht man Memphis?',
        paragraphs: [
          'Als Station an dem Tag, der auch [[attraction:saqqara|Sakkara]] und [[attraction:dahshur|Dahschur]] umfasst. Von den dreien zeigt nur Memphis die Stadt und nicht ihre Gräber.',
        ],
      },
    ],
    faq: [
      [
        'Was gibt es in Memphis in Ägypten zu sehen?',
        'Ein Freilichtmuseum rund um eine liegende Kolossalstatue Ramses’ II., mit einer Alabastersphinx und den Steintischen, auf denen die Apis-Stiere mumifiziert wurden.',
      ],
      [
        'Ist Memphis dasselbe wie Mit Rahina?',
        'Mit Rahina ist das heutige Dorf an der Stelle des alten Memphis. Dort liegt das Freilichtmuseum.',
      ],
      [
        'Woher stammt die Ramses-Statue im Großen Ägyptischen Museum?',
        'Aus Memphis. Sie wurde im 13. Jahrhundert v. Chr. aus den Steinbrüchen von Assuan zum dortigen Ptah-Tempel gebracht.',
      ],
    ],
  },
};
