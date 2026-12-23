import { pickIn, type Pick, type Timeline } from '@/components/story/captions';
import { STOPS } from './scenery';

/** Scenes: the title, the three old cities, the city today. One unit of time each. */
export const SCENES = 5;
const CENTRE = 200;
const FADE = 0.14;

const words = (line: Timeline, items: readonly Element[]): void => {
  items.forEach((item, index) => {
    if (index > 0) {
      line.fromTo(item, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: FADE, ease: 'power2.out' }, index);
    }
    if (index === items.length - 1) return;
    line.to(item, { autoAlpha: 0, y: -40, duration: FADE, ease: 'power2.in' }, index + 1 - FADE);
  });
};

/** The boat goes down the river: near things pass quickly, far ones slowly. */
const sail = (line: Timeline, pick: Pick): void => {
  const legs = [
    { at: 1.45, x: STOPS.babylon },
    { at: 2.45, x: STOPS.minarets },
    { at: 3.45, x: STOPS.today },
  ];
  line.fromTo(
    pick('world'),
    { x: 0, scale: 1, svgOrigin: '200 361' },
    { x: -10, scale: 1.14, duration: 1, ease: 'sine.inOut' },
    0.3,
  );
  for (const { at, x } of legs) {
    const move = { duration: 1, ease: 'sine.inOut' };
    line.to(pick('world'), { x: CENTRE - x, scale: 1, ...move }, at);
    line.to(pick('far'), { x: (CENTRE - x) * 0.35, ...move }, at);
    line.to(pick('fore'), { x: (CENTRE - x) * 1.35, ...move }, at);
    line.to(pick('waves'), { x: (CENTRE - x) * 0.28, ...move }, at);
    line.to(pick('skiff'), { rotation: -3, transformOrigin: '50% 100%', duration: 0.3 }, at);
    line.to(pick('skiff'), { rotation: 0, duration: 0.4 }, at + 0.6);
  }
};

/** One day passes on the way: morning at Giza, the warm hour at Babylon, dusk in the old city, then night. */
const day = (line: Timeline, pick: Pick): void => {
  const fade = (name: string, at: number): void => {
    line.fromTo(pick(name), { opacity: 0 }, { opacity: 1, duration: 0.8 }, at);
  };
  fade('sky-day', 0.4);
  fade('sky-gold', 1.6);
  fade('sky-dusk', 2.5);
  fade('sky-night', 3.4);
  line
    .to(pick('sun'), { x: 90, y: -170, duration: 1.4, ease: 'sine.out' }, 0.2)
    .to(pick('sun'), { x: 250, y: 110, duration: 1.9, ease: 'sine.in' }, 1.6)
    .to(pick('dark'), { opacity: 0.1, duration: 0.8 }, 2.5)
    .to(pick('dark'), { opacity: 0.2, duration: 0.8 }, 3.3)
    .fromTo(pick('stars'), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 3.6);
};

export const journey = (line: Timeline, root: HTMLElement): void => {
  const pick = pickIn(root);
  words(line, pick('words'));
  sail(line, pick);
  day(line, pick);
  line.to({}, { duration: SCENES - 4.45 }, 4.45);
};

/** What the visitor sees as the curtain opens, with no scroll: the sun comes up and the pyramids are laid. */
export const arrival = (line: Timeline, root: HTMLElement): void => {
  const pick = pickIn(root);
  line.from(pick('sun-rise'), { y: 120, duration: 2.2, ease: 'power2.out' }, 0);
  // One moving edge for each pyramid, in as many steps as it has courses: cheaper than moving every stone.
  for (const [index, name] of ['menkaure', 'khafre', 'khufu'].entries()) {
    line.fromTo(
      pick(name),
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'steps(20)', clearProps: 'clipPath' },
      0.2 + index * 0.2,
    );
  }
  line
    .from(pick('skiff'), { x: -260, duration: 2.6, ease: 'power2.out' }, 0)
    .from(root.querySelectorAll('[data-line]'), { y: 60, duration: 1, stagger: 0.11, ease: 'power3.out' }, 0.1);
};
