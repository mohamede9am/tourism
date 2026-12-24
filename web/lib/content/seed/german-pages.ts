import type { Category, Destination, MapTheme, StaticPage, Topic } from '../types';

type Listing = NonNullable<Destination['t']['de']>;
type ById<T> = Readonly<Record<string, T>>;

export const DESTINATIONS_DE: ById<Listing> = {
  cairo: {
    slug: 'kairo',
    name: 'Kairo',
    title: 'Kairo besuchen: Touren, Orte und Tagesausflüge',
    intro:
      'Private Touren in Kairo und Gizeh mit eigenem Guide und Auto: Pyramiden, Museen, Altstadt und Tagesausflüge. Jede Tour zeigt den Tag Stunde für Stunde und die Route auf der Karte.',
  },
};

export const CATEGORIES_DE: ById<NonNullable<Category['t']['de']>> = {
  pyramids: {
    slug: 'pyramiden-touren',
    name: 'Pyramiden-Touren',
    title: 'Pyramiden-Touren ab Kairo: Gizeh, Sakkara, Dahschur',
    intro:
      'Private Touren zu den Pyramidenfeldern, von Gizeh bis Sakkara und Dahschur, mit einem Guide, der erklärt, was Sie sehen.',
  },
  museums: {
    slug: 'museumstouren',
    name: 'Museumstouren',
    title: 'Museumstouren in Kairo mit eigenem Guide',
    intro:
      'Die Museen von Kairo sind groß. Ein eigener Guide wählt den Weg, erzählt die Geschichte hinter den Stücken und geht in Ihrem Tempo.',
  },
  'old-city': {
    slug: 'islamisches-und-koptisches-kairo',
    name: 'Islamisches und koptisches Kairo',
    title: 'Touren im islamischen und koptischen Kairo',
    intro:
      'Die Altstadt zu Fuß und mit dem Auto, mit eigenem Guide: Kirchen, eine Synagoge, Moscheen, die Zitadelle und der Basar.',
  },
  'day-trips': {
    slug: 'tagesausfluege',
    name: 'Tagesausflüge',
    title: 'Private Tagesausflüge ab Kairo',
    intro: 'Ganze Tage aus Kairo hinaus und zurück, mit eigenem Guide und Auto. Sie beginnen und enden an Ihrem Hotel.',
  },
};

export const MAP_THEMES_DE: ById<NonNullable<MapTheme['t']['de']>> = {
  pharaonic: {
    slug: 'pyramiden-und-altes-aegypten',
    name: 'Pyramiden und altes Ägypten',
    title: 'Karte der Pyramiden: Gizeh, Sakkara, Dahschur',
    intro:
      'Die Pyramidenfelder ziehen sich am Westufer des Nils von Gizeh im Norden bis Dahschur im Süden. Die Karte zeigt, wo jeder Ort liegt und welche Touren hinführen.',
  },
  islamic: {
    slug: 'islamisches-kairo',
    name: 'Islamisches Kairo',
    title: 'Karte des islamischen Kairo: Moscheen und Basar',
    intro:
      'Die Moscheen, die Zitadelle und der alte Basar liegen im Osten der Stadt nah beieinander. Die Karte zeigt, wo sie sind und wie ein Tag dort zusammenpasst.',
  },
  'old-cairo': {
    slug: 'koptisches-kairo',
    name: 'Koptisches Kairo',
    title: 'Karte des koptischen Kairo: Kirche und Synagoge',
    intro:
      'In Alt-Kairo liegen eine Kirche, ein Museum und eine Synagoge nur wenige Gehminuten auseinander. Die Karte zeigt, wo sie sind.',
  },
  museums: {
    slug: 'museen-in-kairo',
    name: 'Museen',
    title: 'Karte der Museen in Kairo',
    intro:
      'Die großen Museen verteilen sich über die Stadt, von Gizeh bis in die Innenstadt und nach Alt-Kairo. Die Karte zeigt, welche an denselben Tag passen.',
  },
};

export const TOPICS_DE: ById<NonNullable<Topic['t']['de']>> = {
  'planning-guide': {
    slug: 'reiseplanung',
    name: 'Reiseplanung',
    title: 'Eine Reise nach Kairo planen',
    intro:
      'Was Sie vor dem Buchen wissen wollen: Visum und Einreise, Sicherheit und die beste Reisezeit, mit den Quellen dazu.',
  },
};

export const STATIC_PAGES_DE: Readonly<Record<StaticPage['id'], NonNullable<StaticPage['t']['de']>>> = {
  about: {
    name: 'Über uns',
    title: 'Über uns: private Touren in Kairo mit Geschichte',
    description: 'Wer wir sind, wie unsere privaten Touren in Kairo ablaufen und warum wir über Geschichte schreiben.',
    paragraphs: [
      'Wir organisieren private Touren in Kairo und Gizeh: Ihr eigener Guide, Ihr eigenes Auto und ein Tag, der sich nach dem richtet, was Sie sehen möchten.',
      'Außerdem schreiben wir über die Geschichte der Orte, die wir besuchen. Jeder Artikel nennt seine Quellen, und jede Zahl darin lässt sich prüfen.',
      'Vor der Buchung können Sie uns auf WhatsApp alles fragen. Es antwortet ein Mensch.',
    ],
    faq: [],
  },
  contact: {
    name: 'Kontakt',
    title: 'Kontakt: Fragen Sie uns nach Ihrer Tour',
    description:
      'Fragen Sie nach einer Tour, einem Termin oder einem eigenen Plan. Am schnellsten geht es über WhatsApp.',
    paragraphs: [
      'Sagen Sie uns drei Dinge: wann Sie ankommen, wie viele Sie sind und was Sie sehen möchten. Das reicht für einen ersten Plan.',
    ],
    faq: [],
  },
  faq: {
    name: 'Häufige Fragen',
    title: 'Häufige Fragen zu unseren Touren in Kairo',
    description:
      'Wie die Buchung abläuft, was eine private Tour bedeutet, welche Sprachen unsere Guides sprechen und in welcher Währung die Preise stehen.',
    paragraphs: [],
    faq: [
      {
        question: 'Was bedeutet private Tour?',
        answer:
          'Guide und Auto sind nur für Ihre Gruppe da. Niemand sonst kommt dazu, und der Tag läuft in Ihrem Tempo.',
      },
      {
        question: 'Welche Sprachen sprechen Ihre Guides?',
        answer:
          'Auf der Seite jeder Tour stehen die Sprachen, die es für sie gibt. Sagen Sie uns, welche Sie brauchen, wenn Sie nach einem Termin fragen.',
      },
      {
        question: 'In welcher Währung sind die Preise?',
        answer: 'Alle Preise sind in US-Dollar, und Sie zahlen in US-Dollar.',
      },
      {
        question: 'Wie buche ich?',
        answer:
          'Hat die Seite der Tour den Knopf „Termine prüfen und buchen“, buchen Sie direkt hier: Tag im Kalender wählen, Angaben eintragen, bezahlen. Bei den anderen Touren schicken Sie uns von der Seite aus eine WhatsApp-Nachricht. Wir bestätigen Datum, Abholzeit und Preis und schicken Ihnen dann die Einzelheiten.',
      },
      {
        question: 'Wie bezahle ich?',
        answer:
          'Bei der Online-Buchung zahlen Sie mit Karte auf der Seite des Zahlungsdienstes, und nach der Zahlung zeigt die Website Ihren Buchungsbeleg. Ihre Kartendaten gehen an den Zahlungsdienst und erreichen uns nie. Eine Tour, die Sie über WhatsApp buchen, bezahlen Sie so, wie wir es im Chat vereinbaren.',
      },
      {
        question: 'Sind die Uhrzeiten im Programm fest?',
        answer:
          'Sie zeigen, wie der Tag ungefähr läuft. Ihre Abholzeit wird mit der Buchung bestätigt, und eine private Tour kann auf Wunsch früher oder später beginnen.',
      },
      {
        question: 'Was ist in einer Tagestour enthalten?',
        answer:
          'Ein eigener Guide, ein eigenes klimatisiertes Auto sowie Abholung und Rückfahrt zum Hotel. Auf der Seite jeder Tour steht, was enthalten ist; was dort nicht steht, ist nicht enthalten.',
      },
      {
        question: 'Wo holen Sie mich ab?',
        answer: 'An jedem Hotel in Kairo oder Gizeh. Ihr Guide trifft Sie in der Lobby.',
      },
      {
        question: 'Können Sie mehrere Tage für mich planen?',
        answer:
          'Ja. Die Reisepläne zeigen Ideen für einen bis fünf Tage. Über die Reiseanfrage schicken Sie uns Ihre Daten und Wünsche, und wir ordnen die Tage für Sie.',
      },
      {
        question: 'Was machen Sie mit meinen Daten?',
        answer:
          'Eine Anfrage oder ein Reiseplan fragt nicht nach Name oder Telefonnummer: Wir speichern, was Sie eingetragen haben, etwa Daten und Gruppengröße, und WhatsApp öffnet sich mit Ihrer Nachricht. Eine Online-Buchung fragt nach Name, E-Mail und Telefonnummer, damit wir sie bestätigen und Sie am Tag der Tour erreichen können. Einzelheiten stehen auf der Datenschutzseite.',
      },
    ],
  },
  privacy: {
    name: 'Datenschutz',
    title: 'Datenschutz: was diese Website speichert',
    description:
      'Was wir speichern, wenn Sie diese Website nutzen, was nicht, und welche anderen Dienste beteiligt sind.',
    paragraphs: [
      'Entwurf zur Prüfung. Diese Seite beschreibt in einfachen Worten, was die Website heute tut.',
      'Wenn Sie über die Seite einer Tour oder über „Reise anfragen“ eine Anfrage senden, speichern wir, was Sie eingetragen haben: Tour oder Plan, Ihre Reisedaten, Anzahl der Personen, Sprache des Guides und Ihre Nachricht. Eine Anfrage fragt nicht nach Name oder Telefonnummer, und wir speichern beides nicht.',
      'Wenn Sie online buchen und bezahlen, fragen wir nach Name, E-Mail-Adresse und Telefonnummer und bewahren sie mit der Buchung auf: Tour, Tag, Anzahl der Personen und bezahlter Betrag. Wir nutzen sie, um die Buchung zu bestätigen und Sie am Tag der Tour zu erreichen.',
      'Online bezahlt wird auf der Seite eines Zahlungsdienstes, Stripe oder Kashier. Ihre Kartendaten gehen an dieses Unternehmen und erreichen diese Website nie; es teilt uns mit, ob die Zahlung geklappt hat.',
      'Wenn Sie bei der Buchung das Kästchen dafür ankreuzen, schreiben wir Ihnen auf WhatsApp zu dieser Buchung: Bestätigung oder Stornierung, eine Erinnerung am Vortag und nach der Tour die Bitte um eine Bewertung. Die Nachrichten laufen über Hena, den Nachrichtendienst, den wir nutzen. Er erhält Ihren Namen, Ihre Nummer und die Angaben zur Buchung. Antworten Sie auf eine der Nachrichten, wenn wir aufhören sollen.',
      'Eine Bewertung, die Sie nach einer Tour schreiben, erscheint mit Ihrem Vornamen und dem ersten Buchstaben Ihres Nachnamens, nachdem wir sie gelesen haben.',
      'Der Reiseassistent antwortet aus den Seiten dieser Website. Wir bewahren die eingegebenen Fragen ohne Namen und Adresse auf, um zu sehen, was die Website nicht beantwortet; eine E-Mail-Adresse oder Telefonnummer in einer Frage wird vorher entfernt. Ist der Assistent mit einem Sprachmodell verbunden, gehen die Frage und die passenden Stellen unserer Seiten an Anthropic, den Betreiber des Modells, um die Antwort zu formulieren.',
      'Fotos, die noch nicht auf unserem eigenen Server liegen, werden von Unsplash geladen. Dessen Server sehen Ihre IP-Adresse, wie die jeder Website, die Sie besuchen.',
      'Ihre Anfrage öffnet außerdem WhatsApp mit einer Nachricht, die Sie vor dem Senden lesen und ändern können. Sie enthält einen kurzen Code, damit wir Ihren Chat der Anfrage zuordnen können. Nach dem Senden findet das Gespräch in WhatsApp statt, das Meta nach eigenen Bedingungen betreibt.',
      'Die Karten auf dieser Website bestehen aus Kartenbildern von OpenStreetMap. Ihr Browser holt diese Bilder von dessen Servern, die dabei Ihre IP-Adresse sehen, wie die jeder Website, die Sie besuchen.',
      'Die Website setzt ein Cookie, das sich die angezeigte Sprache merkt. Werbe- oder Tracking-Skripte laufen hier nicht.',
      'Wir zählen, wie oft jede Seite am Tag geöffnet und ihre wichtigsten Knöpfe gedrückt werden. Die Zählung enthält weder Name noch Adresse, Gerät oder Besuchsverlauf, und ein Browser, der kein Tracking wünscht, wird nicht mitgezählt.',
      'Um zu erfahren, was wir zu einer Anfrage gespeichert haben, oder um es löschen zu lassen, schicken Sie uns ihren Code auf WhatsApp.',
    ],
    faq: [],
  },
};
