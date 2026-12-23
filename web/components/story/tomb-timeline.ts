import { captions, count, pickIn, type Pick, type StoryTimeline, type Timeline } from './captions';

/** The first step comes out of the sand, then the rest one by one while the camera goes down with them. */
const descend = (line: Timeline, pick: Pick): void => {
  const [first, ...rest] = pick('step');
  line
    .fromTo(pick('sky-dusk'), { opacity: 0 }, { opacity: 1, duration: 1 }, 1)
    .fromTo(pick('sun'), { y: 0 }, { y: 210, duration: 2 }, 0)
    .fromTo(
      pick('camera'),
      { x: 0, y: 0, scale: 1, svgOrigin: '104 340' },
      { x: 90, y: -30, scale: 2.4, duration: 0.8 },
      0.6,
    )
    .fromTo(pick('sand'), { opacity: 1, y: 0 }, { opacity: 0, y: -16, duration: 0.35 }, 1.25)
    .fromTo(first ?? [], { opacity: 0 }, { opacity: 1, duration: 0.05 }, 1.1)
    .to(pick('camera'), { x: 0, y: -160, scale: 1, duration: 0.7, ease: 'sine.inOut' }, 1.85)
    .fromTo(rest, { opacity: 0 }, { opacity: 1, duration: 0.05, stagger: 0.055 }, 2)
    .fromTo(pick('passage'), { opacity: 0 }, { opacity: 1, duration: 0.15 }, 2.7)
    .to(pick('camera'), { y: -545, duration: 0.5, ease: 'sine.inOut' }, 2.65)
    .fromTo(pick('days'), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 2)
    .to(pick('days'), { opacity: 0, duration: 0.12 }, 2.7);
};

/** The candle: a small light in the dark that grows until it finds the gold. */
const candle = (line: Timeline, pick: Pick): void => {
  line
    .fromTo(pick('dark'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 2.7)
    .fromTo(pick('light'), { attr: { r: 24 } }, { attr: { r: 330 }, duration: 0.65, ease: 'sine.in' }, 3.15)
    .fromTo(pick('candle'), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 3.02)
    .fromTo(
      pick('flame'),
      { scaleY: 0.85, transformOrigin: '50% 100%' },
      { scaleY: 1.12, duration: 0.1, repeat: 11, yoyo: true },
      3,
    )
    .to(pick('light'), { attr: { r: 640 }, duration: 0.7 }, 4)
    .to(pick('candle'), { opacity: 0, duration: 0.15 }, 4.8);
};

const treasure = (line: Timeline, pick: Pick): void => {
  const items = pick('treasure');
  const found = items.filter((_, index) => index % 3 === 0);
  const more = items.filter((_, index) => index % 3 !== 0);
  const land = { opacity: 1, y: 0, duration: 0.14, ease: 'back.out(1.6)', stagger: 0.028 };
  line
    .fromTo(found, { opacity: 0 }, { opacity: 1, duration: 0.01 }, 2.9)
    .fromTo(more, { opacity: 0, y: -26 }, land, 4.05)
    .fromTo(pick('items'), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 4.02)
    .to(pick('items'), { opacity: 0, duration: 0.12 }, 4.86);
};

/** The mask comes forward out of the dark, is measured, and takes its place in the museum. */
const mask = (line: Timeline, pick: Pick): void => {
  line
    .to(pick('light'), { attr: { r: 1 }, duration: 0.3 }, 4.9)
    .fromTo(
      pick('mask'),
      { opacity: 0, attr: { transform: 'translate(200 140) scale(0.5)' } },
      { opacity: 1, attr: { transform: 'translate(200 90) scale(1.1)' }, duration: 0.45, ease: 'power2.out' },
      4.98,
    )
    .fromTo(pick('measure'), { opacity: 0 }, { opacity: 1, duration: 0.15 }, 5.4)
    .to(pick('measure'), { opacity: 0, duration: 0.12 }, 5.84)
    .fromTo(pick('museum'), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 5.9)
    .to(
      pick('mask'),
      { attr: { transform: 'translate(200 188) scale(0.7)' }, duration: 0.45, ease: 'sine.inOut' },
      5.9,
    );
};

/** Seven scenes. */
export const timeline: StoryTimeline = (line, root) => {
  const pick = pickIn(root);
  const [days = '', plus = ''] = (root.dataset.labels ?? '').split('|');
  captions(line, pick('caption'));
  descend(line, pick);
  candle(line, pick);
  treasure(line, pick);
  mask(line, pick);
  count(line, pick('days')[0], { to: 22, at: 2, tail: days });
  count(line, pick('items')[0], { to: 2000, at: 4.02, tail: plus });
  line.to({}, { duration: 0.2 }, 6.8);
};
