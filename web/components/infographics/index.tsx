import type { ReactNode } from 'react';
import type { Infographic } from '@/lib/content/types';
import { Bars, Stats, Steps, Timeline } from './figures';
import { FigureTable, Silhouettes, Week } from './figures-shapes';
import { Reveal } from './reveal';

/** One renderer per figure type. A new type is added here and in the content model; no article page changes. */
const RENDERERS: { readonly [K in Infographic['type']]: (figure: Extract<Infographic, { type: K }>) => ReactNode } = {
  bars: (figure) => <Bars figure={figure} />,
  timeline: (figure) => <Timeline figure={figure} />,
  stats: (figure) => <Stats figure={figure} />,
  steps: (figure) => <Steps figure={figure} />,
  silhouettes: (figure) => <Silhouettes figure={figure} />,
  week: (figure) => <Week figure={figure} />,
  table: (figure) => <FigureTable figure={figure} />,
};

const render = <K extends Infographic['type']>(figure: Extract<Infographic, { type: K }>): ReactNode =>
  RENDERERS[figure.type as K](figure);

export function InfographicFigure({ figure }: { figure: Infographic }) {
  return (
    <Reveal>
      <figure className="my-8 rounded-xl border border-line p-6">
        <figcaption className="mb-5 text-lg font-semibold">{figure.title}</figcaption>
        {render(figure)}
      </figure>
    </Reveal>
  );
}
