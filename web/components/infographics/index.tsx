import type { SectionCode } from '@siyaha/seo-core';
import type { ReactNode } from 'react';
import type { Infographic } from '@/lib/content/types';
import { Bars, Stats, Steps, Timeline } from './figures';
import { FigureTable, Silhouettes, Week } from './figures-shapes';
import { Months } from './months';
import { RouteMap } from './route-map';

/** One renderer per figure type. A new type is added here and in the content model; no article page changes. */
type Renderer<K extends Infographic['type']> = (
  figure: Extract<Infographic, { type: K }>,
  section: SectionCode,
) => ReactNode;

const RENDERERS: { readonly [K in Infographic['type']]: Renderer<K> } = {
  bars: (figure, section) => <Bars figure={figure} section={section} />,
  timeline: (figure, section) => <Timeline figure={figure} section={section} />,
  stats: (figure) => <Stats figure={figure} />,
  steps: (figure) => <Steps figure={figure} />,
  silhouettes: (figure, section) => <Silhouettes figure={figure} section={section} />,
  week: (figure) => <Week figure={figure} />,
  table: (figure) => <FigureTable figure={figure} />,
  months: (figure) => <Months figure={figure} />,
  map: (figure) => <RouteMap figure={figure} />,
};

const render = <K extends Infographic['type']>(
  figure: Extract<Infographic, { type: K }>,
  section: SectionCode,
): ReactNode => RENDERERS[figure.type as K](figure, section);

/**
 * A figure in an article. `data-figure` is what the page's motion looks for: a figure further down the page draws
 * itself when it is scrolled to, and one already on screen is simply there.
 */
export function InfographicFigure({ figure, section }: { figure: Infographic; section: SectionCode }) {
  return (
    <figure data-figure className="my-8 rounded-xl border border-line p-6">
      <figcaption className="mb-5 text-lg font-semibold">{figure.title}</figcaption>
      {render(figure, section)}
    </figure>
  );
}
