import { captions, pickIn, type Pick, type StoryTimeline, type Timeline } from './captions';

/** The line of the ground, which stays still while the camera comes closer or draws back. */
const GROUND = 318;

interface View {
  readonly at: number;
  /** The part of the city that stands in the middle, and how close the camera is. */
  readonly x: number;
  readonly zoom: number;
  readonly takes?: number;
}

const FIRST: View = { at: 0, x: 200, zoom: 1.05 };
const VIEWS: readonly View[] = [
  { at: 0.75, x: 372, zoom: 2.5 },
  { at: 1.8, x: 318, zoom: 2.9 },
  { at: 2.75, x: 105, zoom: 2.1, takes: 0.55 },
  { at: 3.8, x: 118, zoom: 4 },
  { at: 4.75, x: 274, zoom: 2.3, takes: 0.5 },
  { at: 5.75, x: 212, zoom: 2.2 },
  { at: 6.3, x: 108, zoom: 2, takes: 0.6 },
  { at: 6.95, x: 22, zoom: 2.1, takes: 0.35 },
  { at: 7.5, x: 200, zoom: 1, takes: 0.6 },
];

/** Written out as a transform, so that the ground keeps its height at every step between two views. */
const placed = ({ x, zoom }: View) => ({
  attr: { transform: `translate(${200 - x * zoom} ${GROUND * (1 - zoom)}) scale(${zoom})` },
});
/** The hills are far away: they follow a third of the way. */
const far = ({ x, zoom }: View): View => ({ at: 0, x: 200 + (x - 200) * 0.45, zoom: 1 + (zoom - 1) * 0.3 });

const travel = (line: Timeline, pick: Pick): void => {
  line.set(pick('camera'), placed(FIRST), 0).set(pick('hills'), placed(far(FIRST)), 0);
  VIEWS.forEach((view) => {
    const move = { duration: view.takes ?? 0.42, ease: 'sine.inOut' };
    line
      .to(pick('camera'), { ...placed(view), ...move }, view.at)
      .to(pick('hills'), { ...placed(far(view)), ...move }, view.at)
      .to(pick('palms'), { x: (200 - view.x) * 0.9, ...move }, view.at);
  });
};

/** Raises parts out of the ground. The bank in front hides what has not risen yet. */
const raise = (line: Timeline, parts: Element[], by: { from: number; at: number; takes?: number; each?: number }) => {
  line.fromTo(
    parts,
    { y: by.from },
    { y: 0, duration: by.takes ?? 0.4, stagger: by.each ?? 0, ease: 'power2.out' },
    by.at,
  );
};

const build = (line: Timeline, pick: Pick): void => {
  raise(line, pick('fustat'), { from: 22, at: 1.05 });
  raise(line, pick('farther'), { from: 20, at: 1.5, takes: 0.25 });
  raise(line, pick('tulun'), { from: 34, at: 2 });
  raise(line, pick('spiral'), { from: 62, at: 2.2 });
  raise(line, pick('wall'), { from: 16, at: 3.02, takes: 0.3 });
  raise(line, pick('gate'), { from: 30, at: 3.2, takes: 0.25, each: 0.08 });
  raise(line, pick('inside'), { from: 34, at: 3.4 });
  raise(line, pick('azhar'), { from: 46, at: 4.02 });
  raise(line, pick('citadel'), { from: 44, at: 5.05, takes: 0.45 });
  raise(line, pick('between'), { from: 18, at: 5.6, takes: 0.25 });
  raise(line, pick('hassan'), { from: 100, at: 6.02, takes: 0.32 });
  raise(line, pick('minaret').reverse(), { from: 84, at: 6.1, takes: 0.28, each: 0.045 });
  raise(line, pick('new-city'), { from: 48, at: 7.12, takes: 0.3 });
  raise(line, pick('great-mosque'), { from: 90, at: 7.5, takes: 0.4 });
  const label = pick('gate-label');
  line
    .fromTo(label, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 3.5)
    .to(label, { opacity: 0, duration: 0.1 }, 3.78);
};

/** The years on the water: when each is reached, and the year it is. The two with a span turn while it is built. */
const YEARS: readonly { readonly at: number; readonly takes: number; readonly year: number }[] = [
  { at: 1.42, takes: 0.12, year: 750 },
  { at: 1.86, takes: 0.14, year: 876 },
  { at: 2.2, takes: 0.4, year: 879 },
  { at: 2.86, takes: 0.14, year: 969 },
  { at: 3.9, takes: 0.1, year: 970 },
  { at: 4.86, takes: 0.14, year: 1176 },
  { at: 5.86, takes: 0.12, year: 1250 },
  { at: 6.06, takes: 0.72, year: 1517 },
  { at: 6.9, takes: 0.5, year: 1849 },
  { at: 7.9, takes: 0.14, year: 1979 },
];

const years = (line: Timeline, target: Element | undefined): void => {
  if (!target) return;
  const now = { year: 642 };
  const write = (): void => {
    target.textContent = String(Math.round(now.year));
  };
  write();
  line.fromTo(target, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.9);
  YEARS.forEach(({ at, takes, year }) => line.to(now, { year, duration: takes, onUpdate: write }, at));
};

/** One day over a thousand years: morning, noon, dusk, and the lamps of the night. */
const day = (line: Timeline, pick: Pick): void => {
  const night = [...pick('stars'), ...pick('moon'), ...pick('sky-night')];
  line
    .fromTo(pick('sky-noon'), { opacity: 0 }, { opacity: 1, duration: 1.8 }, 0.8)
    .fromTo(pick('sky-dusk'), { opacity: 0 }, { opacity: 1, duration: 1.4 }, 5.7)
    .fromTo(night, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 7.75)
    .fromTo(pick('dark'), { opacity: 0.24 }, { opacity: 0, duration: 1 }, 0.1)
    .to(pick('dark'), { opacity: 0.62, duration: 0.6 }, 7.75)
    .fromTo(pick('lamps'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 8.05)
    .set(pick('sun'), { opacity: 1 }, 0)
    .fromTo(pick('sun'), { x: 350 }, { x: 40, duration: 7.6 }, 0)
    .fromTo(pick('sun'), { y: 262 }, { y: 152, duration: 3.6, ease: 'sine.out' }, 0)
    .to(pick('sun'), { y: 330, duration: 4, ease: 'sine.in' }, 3.7)
    .fromTo(pick('waves'), { x: 0 }, { x: -160, duration: 9 }, 0);
};

/** Nine scenes. */
export const timeline: StoryTimeline = (line, root) => {
  const pick = pickIn(root);
  captions(line, pick('caption'));
  travel(line, pick);
  build(line, pick);
  years(line, pick('year')[0]);
  day(line, pick);
  line.to({}, { duration: 0.2 }, 8.8);
};
