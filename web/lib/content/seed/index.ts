export { articles, topics } from './articles';
export { itineraries } from './itineraries';
export { packages } from './packages';
export { staticPages } from './pages';
export { series } from './series';
export { categories, destinations, mapThemes } from './places';
import { monuments } from './monuments';
import { attractions as sites } from './places';

/** The sites the tours visit, then the single monuments that stand on them. */
export const attractions = [...sites, ...monuments];
export { tours } from './tours';
