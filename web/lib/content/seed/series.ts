import type { Series } from '../types';

/**
 * Stories told in order. An article joins one with `series: { id, part }`; part 0 is the page that introduces the
 * series and lists it whole. The plan of each series is in docs/content/02-islamic-history-and-religious-landmarks.md.
 */
export const series: readonly Series[] = [
  {
    id: 'prophets-battles',
    t: {
      en: { name: 'The battles of the Prophet, one by one' },
      ar: { name: 'غزوات النبي صلى الله عليه وسلم، واحدة واحدة' },
    },
  },
];
