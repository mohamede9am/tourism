import type { Article, SourceLink } from '../types';
import { bestTime } from './guide-best-time';

type GuideText = NonNullable<Article['t']['de']>;

/** The Foreign Office's page, the one German travellers go by. Read in its version of 21 December 2026. */
const AUSWAERTIGES_AMT: SourceLink = {
  label: 'Auswärtiges Amt: Ägypten, Reise- und Sicherheitshinweise (Teilreisewarnung), Stand 21. Dezember 2026',
  url: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/aegyptensicherheit/212622',
};
const SMARTRAVELLER: SourceLink = {
  label: 'Smartraveller, australische Regierung: Reisehinweise für Ägypten (englisch)',
  url: 'https://www.smartraveller.gov.au/destinations/africa/egypt',
};
const US_ADVISORY: SourceLink = {
  label: 'Außenministerium der USA: Reisehinweise für Ägypten, Stufe 2, vom 24. November 2026 (englisch)',
  url: 'https://travel.state.gov/en/international-travel/travel-advisories/egypt.html',
};
const EVISA_FAQ: SourceLink = {
  label: 'Egypt e-Visa Portal, offizielles Portal der ägyptischen Regierung: Fragen und Antworten (englisch)',
  url: 'https://visa2egypt.gov.eg/eVisa/FAQ',
};
const EVISA: SourceLink = {
  label: 'Egypt e-Visa Portal: so wird der Antrag gestellt (englisch)',
  url: 'https://visa2egypt.gov.eg/',
};

const bestTimeDe: GuideText = {
  slug: 'beste-reisezeit-kairo',
  title: 'Beste Reisezeit für Kairo: das Wetter Monat für Monat',
  description:
    'Am kühlsten ist Kairo von Dezember bis Februar, am heißesten von Juni bis August. Die offiziellen Monatswerte und Tipps für einen Tag an den Pyramiden.',
  answer:
    'Am angenehmsten ist Kairo von Oktober bis April: Die durchschnittliche Tageshöchsttemperatur liegt dann zwischen 19 und 30 °C. Am heißesten sind Juni, Juli und August mit durchschnittlich knapp 35 °C. Regen ist das ganze Jahr selten: Kein Monat kommt im Schnitt auf mehr als vier Regentage.',
  sections: [
    {
      heading: 'Wie heiß ist Kairo in den einzelnen Monaten?',
      paragraphs: [
        'Die Grafik zeigt die durchschnittlichen Tiefst- und Höchstwerte jedes Monats, gemessen über dreißig Jahre von 1981 bis 2010. Veröffentlicht hat sie die Weltorganisation für Meteorologie nach den Zahlen des ägyptischen Wetterdienstes.',
        'Am kühlsten ist der Januar mit durchschnittlich 19,0 °C am Tag und 9,7 °C in der Nacht. Tagsüber am heißesten ist der Juli mit durchschnittlich 34,8 °C.',
      ],
      figures: [
        {
          type: 'months',
          title: 'Kairo im Jahresverlauf: durchschnittliche Tiefst- und Höchstwerte',
          unit: '°C',
          caption:
            'Jeder Balken reicht vom durchschnittlichen Tiefst- bis zum Höchstwert des Monats, in °C, auf ganze Grad gerundet.',
          items: [
            { label: 'Jan', low: 9.7, high: 19 },
            { label: 'Feb', low: 10.3, high: 20.3 },
            { label: 'Mär', low: 12.3, high: 23.4 },
            { label: 'Apr', low: 15.4, high: 28.2 },
            { label: 'Mai', low: 18.4, high: 31.9 },
            { label: 'Jun', low: 21.4, high: 34.6 },
            { label: 'Jul', low: 22.9, high: 34.8 },
            { label: 'Aug', low: 23.3, high: 34.5 },
            { label: 'Sep', low: 21.7, high: 33.1 },
            { label: 'Okt', low: 19, high: 29.7 },
            { label: 'Nov', low: 14.6, high: 24.7 },
            { label: 'Dez', low: 11, high: 20.4 },
          ],
        },
      ],
    },
    {
      heading: 'Welche Monate sind für die Pyramiden am besten?',
      paragraphs: [
        'Das Plateau von Gizeh ist offene Wüste mit wenig Schatten, dort zählt die Temperatur mehr als in einem Museum. Von November bis März bleibt der durchschnittliche Höchstwert unter 25 °C, gut für einen ganzen Tag draußen.',
        'April und Oktober sind mit durchschnittlich 28,2 und 29,7 °C wärmer, mit einem frühen Start aber noch angenehm.',
        'Im Sommer kommt es weniger auf den Monat an als auf die Reihenfolge des Tages. Unser [[tour:pyramids-gem|Tag an den Pyramiden und im Großen Ägyptischen Museum]] ist schon so aufgebaut: Plateau und Sphinx am Vormittag, das Museum nach dem Mittagessen.',
      ],
    },
    {
      heading: 'Regnet es in Kairo?',
      paragraphs: [
        'Kaum. Von Mai bis Oktober fallen in jedem Monat durchschnittlich höchstens 0,4 Millimeter. Am nassesten sind Dezember bis März, und selbst dann sind es nur 4 bis 6 Millimeter an weniger als vier Regentagen im Monat.',
      ],
      figures: [
        {
          type: 'stats',
          title: 'Regen ist in Kairo eine Sache von wenigen Tagen im Jahr',
          items: [
            { value: '0,0 mm', label: 'Durchschnittlicher Regen im Juni, Juli und August' },
            { value: '5,7 mm', label: 'Durchschnittlicher Regen im März, dem nassesten Monat' },
            { value: '3,8 Tage', label: 'Regentage im Februar, mehr als in jedem anderen Monat' },
          ],
        },
      ],
    },
    {
      heading: 'Ist es im Winter in Kairo kalt?',
      paragraphs: [
        'Tagsüber nicht. Nachts und am frühen Morgen ist es anders: Im Januar sinkt die Temperatur durchschnittlich auf 9,7 °C. Nehmen Sie für die erste Stunde an den Pyramiden und für den Abend etwas zum Überziehen mit.',
      ],
    },
    {
      heading: 'Wie plane ich einen Tag in den heißen Monaten?',
      paragraphs: [
        'Früh anfangen, die Orte im Freien am Vormittag, die Museen am Nachmittag, und immer Wasser dabei. Eine private Tour kann früher beginnen als im Programm angegeben, wenn Sie das bei der Buchung sagen.',
        'Wie Sie Ihre Tage aufteilen, probieren Sie am einfachsten im Reiseplaner auf unserer Startseite aus: Er zeigt für jeden Monat dieselben Durchschnittswerte.',
      ],
    },
  ],
  sources: (bestTime.t.en?.sources ?? []).map(({ url }) => ({
    label:
      'Weltorganisation für Meteorologie, World Weather Information Service: Kairo, Monatsmittel 1981–2010 (englisch)',
    url,
  })),
  faq: [
    {
      question: 'Welcher Monat ist in Kairo am heißesten?',
      answer:
        'Der Juli mit einer durchschnittlichen Tageshöchsttemperatur von 34,8 °C. Juni und August liegen weniger als ein halbes Grad darunter.',
    },
    {
      question: 'Welcher Monat ist in Kairo am kühlsten?',
      answer: 'Der Januar mit durchschnittlich 19,0 °C am Tag und 9,7 °C in der Nacht.',
    },
    {
      question: 'Regnet es im Winter in Kairo?',
      answer:
        'Ein wenig. Von Dezember bis März fallen durchschnittlich 4 bis 6 Millimeter im Monat, an weniger als vier Tagen.',
    },
  ],
};

const safetyDe: GuideText = {
  slug: 'ist-kairo-sicher',
  title: 'Ist Kairo sicher? Was das Auswärtige Amt sagt',
  description:
    'Was das Auswärtige Amt zu Reisen nach Ägypten sagt, für welche Gebiete die Teilreisewarnung gilt, welche Risiken im Alltag zählen und was dagegen hilft.',
  answer:
    'Das Auswärtige Amt hat für Ägypten eine Teilreisewarnung ausgesprochen. Sie gilt für den Norden des Sinai, das Grenzgebiet zu Israel und entlegene Teile der Sahara, nicht für Kairo. Es rät aber im ganzen Land zu besonderer Vorsicht. Im Alltag zählen vor allem Taschendiebstahl, überhöhte Preise und der Verkehr.',
  sections: [
    {
      heading: 'Was sagt das Auswärtige Amt zu Reisen nach Ägypten?',
      paragraphs: [
        'Es warnt vor Reisen in einzelne Gebiete und rät für das übrige Land zu besonderer Vorsicht. Wir haben die Seite in der Fassung vom 21. Dezember 2026 gelesen; unverändert galt sie seit dem 9. November 2026.',
        'Die Sicherheitslage beschreibt sie insgesamt als stabil und ruhig. Zugleich besteht laut Auswärtigem Amt landesweit ein Risiko terroristischer Anschläge, und in Kairo und anderen Städten sind Demonstrationen möglich. Dieses Risiko können und wollen wir nicht für Sie bewerten. Lesen Sie die Seite selbst, sie wird laufend aktualisiert.',
        'Andere Regierungen klingen ähnlich. Die USA führen Ägypten auf der zweiten von vier Stufen, und auch Australien wählt die zweite von vier.',
      ],
      figures: [
        {
          type: 'table',
          title: 'Für Kairo gilt keine Reisewarnung, aber der Rat zur Vorsicht',
          columns: ['Gebiet', 'Hinweis des Auswärtigen Amts'],
          rows: [
            ['Norden des Sinai', 'Reisewarnung'],
            ['Grenzgebiet zu Israel, außer Taba und Küste', 'Reisewarnung'],
            ['Entlegene Sahara, Grenzgebiete zu Libyen und Sudan', 'Reisewarnung'],
            ['Süden des Sinai', 'Von Ausflügen auf eigene Faust wird abgeraten'],
            ['Übriges Land, auch Kairo', 'Besondere Vorsicht'],
          ],
        },
      ],
    },
    {
      heading: 'Was bedeutet die Lage in der Region für meinen Flug?',
      paragraphs: [
        'Das Auswärtige Amt weist darauf hin, dass neue Kampfhandlungen in der Region den Flugverkehr ohne Vorwarnung einschränken können, bis zu gesperrten Lufträumen und gestrichenen Flügen. Es empfiehlt außerdem, sich in seine Krisenvorsorgeliste einzutragen.',
        'Schauen Sie deshalb kurz vor der Abreise noch einmal nach, und fragen Sie Ihre Fluggesellschaft nach dem Stand.',
      ],
    },
    {
      heading: 'Welche Risiken gibt es im Alltag in Kairo?',
      paragraphs: [
        'Meist kleine. Die Kriminalität nennt das Auswärtige Amt vergleichsweise niedrig; in Städten kommt Kleinkriminalität wie Taschendiebstahl vor. An vielen öffentlichen Orten ist die Polizei stark vertreten, und die Touristenpolizei erreichen Sie unter der Nummer 126.',
        'An den Sehenswürdigkeiten geht es eher ums Geld. Die Reisehinweise der USA nennen überhöhte Preise, Taxifahrer, die zu viel verlangen, und Verkäufer, die Ihnen ein „Geschenk“ in die Hand geben und dann Geld dafür wollen.',
      ],
      figures: [
        {
          type: 'steps',
          title: 'Fünf Gewohnheiten, die das meiste lösen',
          items: [
            { title: 'Wertsachen am Körper', text: 'Vor allem im Gedränge und auf Märkten.' },
            { title: 'Preis vorher klären', text: 'Oder eine Fahrdienst-App nutzen, die den Preis vorab nennt.' },
            { title: 'Keine „Geschenke“ annehmen', text: 'Was in Ihrer Hand liegt, soll am Ende bezahlt werden.' },
            { title: 'Nachts nicht allein zu Fuß', text: 'Das rät das Auswärtige Amt allein reisenden Frauen.' },
            { title: 'Touristenpolizei: 126', text: 'Die Nummer vor der Reise speichern.' },
          ],
        },
      ],
    },
    {
      heading: 'Ist Kairo für allein reisende Frauen sicher?',
      paragraphs: [
        'Das Auswärtige Amt rät allein reisenden Frauen, nachts in Großstädten außerhalb der Touristenzonen nicht zu Fuß unterwegs zu sein. Die Reisehinweise der USA und Australiens werden deutlicher: Belästigung von Frauen, auch von Ausländerinnen, ist ein Problem, von Bemerkungen bis zu ungewolltem Körperkontakt.',
        'Ihr praktischer Rat: Fahrdienst-Apps oder lizenzierte Taxis nehmen, prüfen, ob der Fahrer zur App passt, und sich zurückhaltend kleiden. Australien empfiehlt Frauen Kleider bis zum Knie oder länger und lange Ärmel, Männern außerhalb der Touristengebiete keine kurzen Hosen.',
      ],
    },
    {
      heading: 'Wie ist der Verkehr?',
      paragraphs: [
        'Ihn bemerken Besucher zuerst. Das Auswärtige Amt beschreibt die Fahrweise als oft sehr riskant und das Unfallrisiko als hoch, und es rät von Fahrten in der Nacht ab. Für Taxis empfiehlt es Apps mit vorab festgelegtem Preis, sonst nur mit Taxameter oder ausgehandeltem Preis.',
        'Das ist etwas, was eine private Tour wirklich ändert: Ein Fahrer bringt Sie vom Hotel zu jedem Ort und zurück. Sie müssen unterwegs weder große Straßen überqueren noch um Fahrpreise handeln.',
      ],
    },
    {
      heading: 'Welche Regeln überraschen Besucher?',
      paragraphs: [
        'Drohnen dürfen nur mit vorheriger Genehmigung der ägyptischen Luftfahrtbehörde ins Land; sonst drohen Beschlagnahme und Festnahme. Antike Gegenstände auszuführen ist streng verboten, Korallen und Muscheln ebenso. Militär- und Polizeianlagen dürfen ohne Genehmigung nicht fotografiert werden.',
        'Klären Sie bei Medikamenten wie starken Schmerzmitteln oder ADHS-Mitteln vorab mit der ägyptischen Vertretung, ob Sie sie mitnehmen dürfen. Alles zu Pass und Visum steht in [[article:egypt-tourist-visa|Visum für Ägypten]], alles zur Hitze in [[article:best-time-to-visit-cairo|Beste Reisezeit für Kairo]].',
      ],
    },
    {
      heading: 'Soll ich also hinfahren?',
      paragraphs: [
        'Das entscheiden Sie, und die offizielle Seite ist der richtige Ort dafür. Sie kann sich seit unserem Lesen geändert haben; der Link steht unten in den Quellen.',
        'Was wir Ihnen sagen können, ist, wie wir arbeiten: eigener Guide, eigenes Auto, vom Hotel und zurück, an einem Tag, dessen Stationen Sie vor der Buchung auf der Seite der Tour sehen.',
      ],
    },
  ],
  sources: [AUSWAERTIGES_AMT, US_ADVISORY, SMARTRAVELLER],
  faq: [
    {
      question: 'Gibt es eine Reisewarnung für Kairo?',
      answer:
        'Nein. Die Teilreisewarnung des Auswärtigen Amts gilt für den Norden des Sinai, das Grenzgebiet zu Israel und entlegene Teile der Sahara. Für das übrige Land rät es zu besonderer Vorsicht. Den aktuellen Stand zeigt seine Seite.',
    },
    {
      question: 'Welche Nummer hat die Touristenpolizei in Ägypten?',
      answer: 'Die 126. So nennt sie das Auswärtige Amt.',
    },
    {
      question: 'Darf ich eine Drohne nach Ägypten mitnehmen?',
      answer:
        'Nicht ohne vorherige Genehmigung der ägyptischen Zivilluftfahrtbehörde. Sonst wird sie beim Zoll beschlagnahmt, und eine Festnahme ist möglich.',
    },
    {
      question: 'Sollte man in Kairo Taxi fahren?',
      answer:
        'Das Auswärtige Amt empfiehlt Fahrdienst-Apps, bei denen der Preis vorab feststeht. Ein normales Taxi nehmen Sie besser nur mit Taxameter oder vorher ausgehandeltem Preis.',
    },
  ],
};

const visaDe: GuideText = {
  slug: 'visum-aegypten',
  title: 'Visum für Ägypten: Kosten, eVisum und Einreise',
  description:
    'So bekommen Deutsche ein Touristenvisum für Ägypten: online als eVisum, am Flughafen Kairo per QR-Code oder vorab beim Konsulat. Kosten und Dokumente.',
  answer:
    'Deutsche brauchen für Kairo ein Visum. Online auf dem Portal der ägyptischen Regierung kostet das eVisum für eine Einreise 30 US-Dollar. Am Flughafen Kairo zahlen Sie 36 US-Dollar für das Visum bei der Ankunft mit QR-Code. Ihr Reisepass muss bei der Einreise noch mindestens sechs Monate gültig sein.',
  sections: [
    {
      heading: 'Wie beantrage ich das eVisum für Ägypten?',
      paragraphs: [
        'Auf dem Egypt e-Visa Portal, der Website der ägyptischen Regierung. Sie legen ein Konto an, füllen den Antrag aus und zahlen mit Kredit- oder Debitkarte. Das Portal bittet darum, den Antrag mindestens sieben Tage vor der Abreise zu stellen.',
        'Ein Touristenvisum für eine Einreise kostet dort 30 US-Dollar, eines für mehrere Einreisen 65 US-Dollar. Die Gebühr wird nicht erstattet. Jeder Reisende stellt den Antrag über sein eigenes Konto; Eltern können ihn für ihre Kinder über das eigene stellen.',
      ],
      figures: [
        {
          type: 'steps',
          title: 'Das eVisum in vier Schritten',
          items: [
            { title: 'Konto anlegen', text: 'Auf dem offiziellen Portal, ein Konto pro Person.' },
            { title: 'Antrag und Zahlung', text: 'Per Karte, mindestens sieben Tage vor der Abreise.' },
            { title: 'Auf die E-Mail warten', text: 'Das Portal schreibt, wenn der Antrag bearbeitet ist.' },
            { title: 'Ausdrucken', text: 'Den Ausdruck zeigen Sie bei der Einreise.' },
          ],
        },
      ],
    },
    {
      heading: 'Bekomme ich das Visum auch am Flughafen Kairo?',
      paragraphs: [
        'Ja. Laut Auswärtigem Amt ersetzt dort seit dem 1. September 2026 ein QR-Code den Aufkleber im Pass. Er kostet 30 US-Dollar plus 6 US-Dollar Bearbeitungsgebühr. Sie können ihn vorab auf visaonarrival.gov.eg beantragen oder am Flughafen kaufen, an Automaten mit Karte oder ohne Karte bar am Bankschalter. Rechnen Sie dabei mit Wartezeit.',
        'An anderen Flughäfen kostet das Visum bei der Ankunft 30 US-Dollar, zu zahlen an den Bankschaltern vor der Passkontrolle.',
        'Wer es lieber vorher erledigt, bekommt das Visum auch bei der ägyptischen Auslandsvertretung, für 35 Euro plus 3 Euro Bearbeitungsgebühr.',
      ],
      figures: [
        {
          type: 'table',
          title: 'Vier Wege zum Touristenvisum für eine Einreise',
          columns: ['Wo', 'Preis', 'So zahlen Sie'],
          rows: [
            ['Online, e-Visa Portal', '30 US-Dollar', 'Karte, vor der Reise'],
            ['Flughafen Kairo, QR-Code', '36 US-Dollar', 'Karte, oder bar am Bankschalter'],
            ['Andere Flughäfen, bei Ankunft', '30 US-Dollar', 'Am Bankschalter vor der Passkontrolle'],
            ['Ägyptische Auslandsvertretung', '35 Euro plus 3 Euro', 'Vor der Reise'],
          ],
        },
      ],
    },
    {
      heading: 'Reicht der Personalausweis für Ägypten?',
      paragraphs: [
        'Er wird bei der Einreise angenommen, aber das Auswärtige Amt empfiehlt den Reisepass, weil der Personalausweis nicht überall in Ägypten als Ausweis anerkannt wird.',
        'Wer trotzdem mit dem Personalausweis reist, braucht zwei biometrische Passfotos. Das Visum kommt dann auf ein gesondertes Blatt, das Sie während der ganzen Reise bei sich tragen und bei der Ausreise vorzeigen. Ein vorläufiger Personalausweis genügt nicht, ein vorläufiger Reisepass schon.',
      ],
    },
    {
      heading: 'Gilt der Sinai-Stempel auch für Kairo?',
      paragraphs: [
        'Nein. Der Stempel gilt bis zu 15 Tage und nur für Sharm el-Sheikh, Dahab, Nuweiba und Taba. Wenn Kairo und die Pyramiden zu Ihrer Reise gehören, brauchen Sie das Visum. Am Flughafen Sharm el-Sheikh gibt es das für ganz Ägypten gültige Visum bei der Ankunft für 30 US-Dollar.',
      ],
    },
    {
      heading: 'Was gilt für Reisende aus Österreich und der Schweiz?',
      paragraphs: [
        'Diese Seite stützt sich auf das deutsche Auswärtige Amt und auf das e-Visa Portal, gelesen am 23. und 24. Dezember 2026. Das Portal führt eine Liste der Länder, deren Bürger das eVisum beantragen können. Prüfen Sie Ihren Pass dort und beim Außenministerium Ihres Landes; die Regeln können sich kurzfristig ändern.',
        'Ist das Visum geklärt, fehlt noch der Zeitpunkt: [[article:best-time-to-visit-cairo|die beste Reisezeit für Kairo]].',
      ],
    },
  ],
  sources: [AUSWAERTIGES_AMT, EVISA_FAQ, EVISA],
  faq: [
    {
      question: 'Was kostet das Visum für Ägypten?',
      answer:
        'Das eVisum kostet auf dem offiziellen Portal 30 US-Dollar für eine und 65 US-Dollar für mehrere Einreisen. Am Flughafen Kairo sind es 36 US-Dollar, beim Konsulat 35 Euro plus 3 Euro Bearbeitungsgebühr.',
    },
    {
      question: 'Wie lange vorher sollte ich das eVisum beantragen?',
      answer: 'Das offizielle Portal bittet um mindestens sieben Tage vor der Abreise.',
    },
    {
      question: 'Kann ich mit dem Personalausweis nach Ägypten reisen?',
      answer:
        'Die Einreise ist damit möglich, mit zwei biometrischen Passfotos. Das Auswärtige Amt empfiehlt aber den Reisepass, weil der Personalausweis nicht überall anerkannt wird.',
    },
    {
      question: 'Wie lange muss mein Reisepass noch gültig sein?',
      answer: 'Mindestens sechs Monate ab der Einreise.',
    },
  ],
};

/** German guides by article id. Two of them are written for a German passport, so their facts have German sources. */
export const GUIDES_DE: Readonly<Record<string, GuideText>> = {
  'best-time-to-visit-cairo': bestTimeDe,
  'is-cairo-safe': safetyDe,
  'egypt-tourist-visa': visaDe,
};
