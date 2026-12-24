import type { Itinerary, Package, Tour, TourText } from '../types';

/** The words of a tour. The times, the minutes and the places of the day are the tour's own, whatever the language. */
export interface GermanTour extends Omit<TourText, 'itinerary'> {
  /** One pair for each stop of the tour, in the same order. */
  readonly stops: readonly (readonly [name: string, description: string])[];
}

const COMMON = {
  included: ['Eigener Guide', 'Eigenes klimatisiertes Auto', 'Abholung am Hotel und Rückfahrt'],
  excluded: ['Alles, was nicht als enthalten aufgeführt ist'],
  pickup: 'Jedes Hotel in Kairo oder Gizeh.',
  faq: [],
} satisfies Partial<GermanTour>;

const PICKUP = ['Abholung am Hotel', 'Ihr Guide trifft Sie in der Lobby.'] as const;
const LUNCH = ['Mittagspause', 'Halt in einem Restaurant vor Ort.'] as const;
const RETURN = ['Rückfahrt zum Hotel', 'Wir bringen Sie bis zu Ihrem Hotel.'] as const;

export const TOURS_DE: Readonly<Record<Tour['id'], GermanTour>> = {
  'pyramids-gem': {
    ...COMMON,
    slug: 'pyramiden-gizeh-grosses-aegyptisches-museum-private-tour',
    title: 'Pyramiden und Großes Ägyptisches Museum: Tour ab Kairo',
    summary:
      'Ein ganzer Tag auf dem Plateau von Gizeh mit eigenem Guide und Auto: die drei Pyramiden, die Sphinx und dann das Große Ägyptische Museum, in dem sich erklärt, was Sie draußen gesehen haben.',
    metaDescription:
      'Private Tour ab Kairo zu den Pyramiden von Gizeh, zur Sphinx und ins Große Ägyptische Museum, mit eigenem Guide und Auto, Stunde für Stunde.',
    highlights: ['Die drei Pyramiden und die Sphinx mit eigenem Guide', 'Das Große Ägyptische Museum am selben Tag'],
    stops: [
      PICKUP,
      ['Pyramiden von Gizeh', 'Geführter Besuch des Plateaus und der drei Pyramiden.'],
      ['Große Sphinx', 'Zu Fuß mit Ihrem Guide hinunter zur Sphinx.'],
      LUNCH,
      ['Großes Ägyptisches Museum', 'Geführter Besuch der Hauptgalerien.'],
      RETURN,
    ],
  },
  'pyramid-fields': {
    ...COMMON,
    slug: 'sakkara-memphis-dahschur-private-tour',
    title: 'Sakkara, Memphis und Dahschur: Tagesausflug ab Kairo',
    summary:
      'Die Pyramiden vor den Pyramiden. Ein Tag südlich von Gizeh mit eigenem Guide, von der Stufenpyramide in Sakkara bis zur Knickpyramide und zur Roten Pyramide in Dahschur, mit einem Halt in Memphis.',
    metaDescription:
      'Privater Tagesausflug ab Kairo nach Sakkara, Memphis und Dahschur mit eigenem Guide: Stufenpyramide, Knickpyramide, Rote Pyramide und das alte Memphis.',
    highlights: ['Die Pyramidenfelder südlich von Gizeh an einem Tag', 'Ruhigere Orte mit eigenem Guide'],
    stops: [
      PICKUP,
      ['Dahschur', 'Die Knickpyramide und die Rote Pyramide.'],
      ['Sakkara', 'Die Stufenpyramide und die Gräber ringsum.'],
      ['Memphis', 'Das Freilichtmuseum in Mit Rahina.'],
      LUNCH,
      RETURN,
    ],
  },
  'old-city': {
    ...COMMON,
    slug: 'islamisches-und-koptisches-kairo-private-tour',
    title: 'Islamisches und koptisches Kairo: private Altstadttour',
    summary:
      'Die Altstadt an einem Tag mit eigenem Guide: am Vormittag Kirche, Synagoge und Museum in Alt-Kairo, danach die Zitadelle, die großen Moscheen und die Gassen des Khan el-Khalili.',
    metaDescription:
      'Private Altstadttour in Kairo an einem Tag: Hängende Kirche, Zitadelle, die großen Moscheen und der Basar Khan el-Khalili, mit eigenem Guide.',
    highlights: [
      'Kirche, Synagoge und Museum in Alt-Kairo',
      'Die Zitadelle, die großen Moscheen und der Khan el-Khalili',
    ],
    stops: [
      PICKUP,
      ['Hängende Kirche', 'Geführter Besuch der Kirche.'],
      ['Ben-Esra-Synagoge', 'Ein kurzer Besuch mit Ihrem Guide.'],
      ['Koptisches Museum', 'Geführter Besuch der Sammlung.'],
      ['Zitadelle von Kairo', 'Die Festung und der Blick über die Altstadt.'],
      LUNCH,
      ['Sultan-Hassan-Moschee', 'Geführter Besuch unterhalb der Zitadelle.'],
      ['Al-Azhar-Moschee', 'Ein Besuch der Moschee im Herzen der Altstadt.'],
      ['Khan el-Khalili', 'Freie Zeit im Basar, Ihr Guide bleibt in der Nähe.'],
      RETURN,
    ],
  },
  'museums-day': {
    ...COMMON,
    slug: 'aegyptisches-museum-und-koenigsmumien-private-tour',
    title: 'Ägyptisches Museum und Königsmumien: private Tour',
    summary:
      'Zwei Museen mit einem Guide, der erklärt, was Sie sehen und warum es zählt: am Vormittag das Ägyptische Museum am Tahrir-Platz, nach dem Mittagessen das Nationalmuseum der Ägyptischen Zivilisation.',
    metaDescription:
      'Private Museumstour in Kairo: Ägyptisches Museum am Tahrir-Platz und Nationalmuseum der Ägyptischen Zivilisation mit den Königsmumien an einem Tag.',
    highlights: ['Zwei Museen mit einem Guide, der erklärt, was Sie sehen', 'Ein Tag überwiegend in Innenräumen'],
    stops: [
      PICKUP,
      ['Ägyptisches Museum am Tahrir-Platz', 'Geführter Besuch der wichtigsten Säle.'],
      LUNCH,
      ['Nationalmuseum der Ägyptischen Zivilisation', 'Geführter Besuch der Galerien.'],
      RETURN,
    ],
  },
  'alexandria-day': {
    ...COMMON,
    slug: 'alexandria-tagesausflug-ab-kairo',
    title: 'Alexandria: privater Tagesausflug ab Kairo',
    summary:
      'Ein langer Tag aus Kairo hinaus und zurück, mit eigenem Guide und Auto: die Fahrt ans Mittelmeer, die Stadt Alexandria und am Abend wieder Ihr Hotel.',
    highlights: ['Eigener Guide und eigenes Auto', 'Ganzer Tag'],
    stops: [
      ['Abholung am Hotel in Kairo', 'Fahrt nach Alexandria.'],
      ['Alexandria', 'Geführter Besuch der Stadt.'],
      ['Rückfahrt nach Kairo', 'Wir bringen Sie bis zu Ihrem Hotel.'],
    ],
  },
};

export const PACKAGES_DE: Readonly<Record<Package['id'], NonNullable<Package['t']['de']>>> = {
  'cairo-4-days': {
    slug: 'kairo-4-tage',
    title: 'Kairo in 4 Tagen: privates Reisepaket',
    summary:
      'Vier Tage Kairo, fertig organisiert: ein Hotel in der Kategorie Ihrer Wahl, Flughafentransfers und zwei volle Tage mit eigenem Guide, einer an den Pyramiden und im Großen Ägyptischen Museum, einer in der Altstadt.',
    metaDescription:
      'Kairo-Paket für 4 Tage: Hotel in der Kategorie Ihrer Wahl, Flughafentransfers und zwei volle Tage mit eigenem Guide an den Pyramiden und in der Altstadt.',
    itinerary: [
      { title: 'Ankunft in Kairo', description: 'Abholung am Flughafen und Fahrt zu Ihrem Hotel.' },
      {
        title: 'Pyramiden von Gizeh und Großes Ägyptisches Museum',
        description: 'Ganzer Tag mit Ihrem eigenen Guide.',
      },
      { title: 'Islamisches und koptisches Kairo', description: 'Die Altstadt mit Ihrem eigenen Guide.' },
      { title: 'Abreise', description: 'Fahrt zum Flughafen Kairo.' },
    ],
    included: [
      '3 Nächte in der Hotelkategorie Ihrer Wahl',
      'Eigener Guide und eigenes Auto an den Tourtagen',
      'Flughafentransfers',
    ],
    excluded: ['Internationale Flüge', 'Alles, was nicht als enthalten aufgeführt ist'],
    faq: [],
  },
};

export const ITINERARIES_DE: Readonly<Record<Itinerary['id'], NonNullable<Itinerary['t']['de']>>> = {
  'cairo-1-day': {
    slug: 'kairo-an-einem-tag',
    name: '1 Tag',
    title: 'Kairo an einem Tag: was Sie sehen sollten',
    intro:
      'Wenn Sie nur einen Tag in Kairo haben, verbringen Sie ihn an den Pyramiden von Gizeh und im Großen Ägyptischen Museum. Hier ist der Tag, Station für Station, mit der Route auf der Karte.',
  },
  'cairo-2-days': {
    slug: 'kairo-in-2-tagen',
    name: '2 Tage',
    title: 'Kairo in 2 Tagen: ein Plan, den Sie ändern können',
    intro:
      'Zwei Tage zeigen die zwei Seiten Kairos: das alte Ägypten in Gizeh und die islamische und koptische Altstadt. Jeder Tag steht hier mit seinen Stationen und seiner Karte.',
  },
  'cairo-3-days': {
    slug: 'kairo-in-3-tagen',
    name: '3 Tage',
    title: 'Kairo in 3 Tagen: ein Plan, den Sie ändern können',
    intro:
      'Der dritte Tag ergänzt die beiden klassischen um die älteren Pyramidenfelder südlich von Gizeh. Jeder Tag ist eine private Tour, mit ihren Stationen und der Route auf der Karte.',
  },
  'cairo-4-days': {
    slug: 'kairo-in-4-tagen',
    name: '4 Tage',
    title: 'Kairo in 4 Tagen: ein Reiseplan zum Anpassen',
    intro:
      'Vier Tage lassen nach den drei klassischen Platz für zwei Museen in der Stadt, darunter das mit den Königsmumien. Jeder Tag ist eine private Tour.',
  },
  'cairo-5-days': {
    slug: 'kairo-in-5-tagen',
    name: '5 Tage',
    title: 'Kairo in 5 Tagen: Reiseplan mit Alexandria',
    intro:
      'Fünf Tage reichen für Kairo und einen Tag außerhalb: die Pyramiden, die Altstadt, die älteren Pyramidenfelder, die Museen und Alexandria. Jeder Tag ist eine private Tour mit ihren Stationen.',
  },
};
