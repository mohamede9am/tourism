/**
 * The photo each page shows first, by its file name, where the first one filed under the page would repeat a picture
 * another page already leads with. The key is a place's id, or `article:` and an article's id. A photo picked in the
 * dashboard still wins. `web/test/photos.test.ts` keeps any two covers from being the same.
 */
export const LEAD_FILES: Readonly<Record<string, string>> = {
  'great-pyramid': '1541769740-098e80269166',
  'menkaure-pyramid': '1643667996984-fcc69743449d',
  dahshur: '1697453809017-4f65bd6d7f45',
  'muhammad-ali-mosque': '1599837399793-8fbc93bde017',
  saqqara: '1738512156462-408182814b21',

  'article:gem-what-to-see': 'Grand Egyptian Museum 2025 (67482).jpg',
  'article:gem-tickets-hours': 'Grand Egyptian Museum 2025 (70046).jpg',
  'article:cairo-museums-compared': '1553835569-40485611296c',
  'article:old-city-day-guide': '1680603276970-3823498aaa2f',
  'article:giza-plateau-visit-order': '1503177119275-0aa32b3a9368',
  'article:egypt-tourist-visa': '1761561044700-4262beec7d63',
  'article:cairo-airport-to-city': '1541769740-098e80269166',
  'article:cairo-with-kids': '1558311728-c3407ad09492',
  'article:ramadan-in-egypt': '1710211288826-b7df3ab71588',
  'article:what-to-wear-in-egypt': '1569531955317-390fbbc73f17',
  'article:mummification-step-by-step': '1678460425444-5ed6473f9334',
  'article:egyptian-gods': '1678308510962-7933731202e7',
  'article:how-pyramids-built': '1723992275974-19b07d4f7274',
  'article:three-pyramids-compared': '1570026517541-258404ea3bfc',
  'article:who-built-the-pyramids': '1606419598569-be875601708d',
  'article:from-saqqara-to-giza': '1632836404155-271fb5bc1810',
  'article:great-sphinx-story': '1723284618194-e088ba54f60a',
  'article:tutankhamun-tomb-and-treasure': '1767938072548-112727a13266',
  'article:ancient-egypt-in-one-page': '1710659077496-56e21148f7fb',
  'article:historic-cairo-thousand-years': '1601411972811-a77044c3a428',
  'article:three-mosques-three-ages': '1616509754173-f3c54706127d',
  'article:cairo-citadel-history': '1710659765212-835adf573927',
  'article:coptic-cairo-history': '1680053550458-d048bbf8619b',
  'article:khan-el-khalili-and-al-muizz': '1710211288908-85757461216e',
  'article:why-cairo-is-here': '1679685301491-e7dab08934c3',
};
