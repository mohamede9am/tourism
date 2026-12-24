import type { OpeningText } from '../stories/opening';

export const openingDe: OpeningText = {
  name: 'Kairo entlang des Nils, von den Pyramiden bis heute',
  skip: 'Direkt zum Reiseplaner',
  scroll: 'Scrollen und durch die Zeit segeln',
  loading: 'Die Seite wird geöffnet',
  build: 'Reise planen',
  start: 'Anfang',
  stops: [
    {
      id: 'giza',
      when: '26. Jahrhundert v. Chr.',
      title: 'Gizeh',
      text: 'Die Cheops-Pyramide wächst auf etwa 147 Meter.',
      placeIds: ['giza-pyramids', 'sphinx'],
    },
    {
      id: 'babylon',
      when: 'Römische Zeit',
      title: 'Babylon',
      text: 'Eine Festung am Fluss. In und um ihre Mauern stehen Kirchen, ein Museum und eine Synagoge.',
      placeIds: ['babylon-fortress', 'hanging-church'],
    },
    {
      id: 'minarets',
      when: '876 bis 1176',
      title: 'Stadt der Minarette',
      text: 'Das Spiralminarett von Ibn Tulun, dann die Zitadelle, die Saladin beginnen ließ.',
      placeIds: ['ibn-tulun', 'citadel'],
    },
  ],
  today: {
    when: 'Heute',
    title: 'Alles in einer Stadt',
    text: 'Wie lange Sie bleiben und wo Sie anfangen, entscheiden Sie.',
  },
};
