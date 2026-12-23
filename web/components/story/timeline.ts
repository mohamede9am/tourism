import type { gsap as Gsap } from 'gsap';

type Timeline = ReturnType<typeof Gsap.timeline>;
type Pick = (name: string) => Element[];

/** The time taken to pass from one caption to the next, in scenes. */
const FADE = 0.16;

const captions = (line: Timeline, items: readonly Element[]): void => {
  items.forEach((item, index) => {
    // The title moves inside its caption: a caption that moved itself would carry the title out of the sky.
    const title = item.querySelector('.story-title');
    if (index > 0) {
      line.fromTo(item, { autoAlpha: 0 }, { autoAlpha: 1, duration: FADE }, index);
      line.fromTo(title, { y: 34 }, { y: 0, duration: FADE, ease: 'power2.out' }, index);
    }
    if (index === items.length - 1) return;
    line.to(item, { autoAlpha: 0, duration: FADE }, index + 1 - FADE);
    line.to(title, { y: -34, duration: FADE, ease: 'power2.in' }, index + 1 - FADE);
  });
};

/** One day passes over the story: night, morning, noon and dusk, with the sun crossing the sky. */
const day = (line: Timeline, pick: Pick): void => {
  const [morning, noon, dusk] = ['sky-morning', 'sky-noon', 'sky-dusk'].map(pick);
  line
    .fromTo(morning ?? [], { opacity: 0 }, { opacity: 1, duration: 1.4 }, 0.1)
    .fromTo(noon ?? [], { opacity: 0 }, { opacity: 1, duration: 1.6 }, 2)
    .fromTo(dusk ?? [], { opacity: 0 }, { opacity: 1, duration: 1.3 }, 6)
    .fromTo(pick('stars'), { opacity: 1 }, { opacity: 0, duration: 0.8 }, 0.1)
    .to(pick('stars'), { opacity: 0.5, duration: 0.6 }, 7.2)
    .fromTo(pick('dark'), { opacity: 0.55 }, { opacity: 0, duration: 1.8 }, 0.1)
    .to(pick('dark'), { opacity: 0.1, duration: 1.2 }, 6.4)
    .fromTo(pick('sun'), { x: 372 }, { x: 140, duration: 3.9 }, 0.3)
    .to(pick('sun'), { x: 70, duration: 3.7 }, 4.2)
    .fromTo(pick('sun'), { y: 370 }, { y: 44, duration: 3.6, ease: 'sine.out' }, 0.3)
    .to(pick('sun'), { y: 250, duration: 4, ease: 'sine.in' }, 3.9);
};

const river = (line: Timeline, pick: Pick): void => {
  line
    .fromTo(pick('boat'), { x: 520, y: 372 }, { x: 236, duration: 1, ease: 'sine.out' }, 1)
    .to(pick('boat'), { x: 120, duration: 0.9 }, 2)
    .to(pick('boat'), { x: -620, duration: 1.6, ease: 'sine.in' }, 2.9)
    .fromTo(pick('boat'), { rotation: -1.5 }, { rotation: 1.5, duration: 0.4, repeat: 7, yoyo: true }, 1)
    .fromTo(pick('waves'), { x: 0 }, { x: -160, duration: 8 }, 0);
};

/** Three blocks climb the ramp one after another; each is gone once it reaches the top. */
const sledges = (line: Timeline, pick: Pick): void => {
  pick('sledge').forEach((item, index) => {
    const at = 3.05 + index * 0.24;
    line
      .fromTo(item, { x: 208, y: 338, rotation: -28 }, { x: 270, y: 305, duration: 0.55 }, at)
      .fromTo(item, { opacity: 0 }, { opacity: 1, duration: 0.05 }, at)
      .to(item, { opacity: 0, duration: 0.06 }, at + 0.49);
  });
};

/** Khufu's pyramid: the camera moves in, blocks climb the ramp, the courses land one on another, then the casing. */
const build = (line: Timeline, pick: Pick, metre: string): void => {
  const courses = pick('khufu').flatMap((item) => [...item.children]);
  const counter = pick('counter')[0];
  const height = { value: 0 };
  const land = { opacity: 1, y: 0, duration: 0.22, stagger: 0.09, ease: 'power2.in' };
  line
    .fromTo(
      pick('camera'),
      { scale: 1, x: 0, svgOrigin: '316 340' },
      { scale: 2.2, x: -116, duration: 0.9, ease: 'sine.inOut' },
      2.3,
    )
    .fromTo(courses.slice(0, 8), { opacity: 0, y: -26 }, { ...land, stagger: 0.07 }, 2.7)
    .fromTo(pick('ramp'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 3)
    .to(pick('ramp'), { attr: { points: '180,340 292,280 292,340' }, duration: 0.6 }, 3.9)
    .fromTo(courses.slice(8), { opacity: 0, y: -26 }, { ...land, stagger: 0.05 }, 4)
    .fromTo(
      pick('measure'),
      { opacity: 0, scaleY: 0, svgOrigin: '393 340' },
      { opacity: 1, scaleY: 1, duration: 0.8 },
      4,
    )
    .fromTo(pick('counter'), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 4)
    .to(
      height,
      {
        value: 147,
        duration: 0.8,
        onUpdate: () => counter && (counter.textContent = `${Math.round(height.value)} ${metre}`),
      },
      4,
    )
    .to([...pick('counter'), ...pick('measure'), ...pick('ramp')], { opacity: 0, duration: 0.2 }, 5)
    .set(pick('casing-khufu'), { opacity: 1 }, 5.05)
    .fromTo(pick('sweep'), { attr: { width: 0 } }, { attr: { width: 151 }, duration: 0.7 }, 5.1);
};

/** The camera draws back, the son's and the grandson's rise beside the first, and the casing goes with the years. */
const family = (line: Timeline, pick: Pick): void => {
  const later = [...pick('khafre'), ...pick('menkaure')].map((item) => [...item.children]);
  line
    .to(pick('camera'), { scale: 1, x: 0, duration: 0.6, ease: 'sine.inOut' }, 5.95)
    .fromTo(later[0] ?? [], { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.016 }, 6.1)
    .fromTo(later[1] ?? [], { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.02 }, 6.3)
    .to(pick('casing-others'), { opacity: 1, duration: 0.15 }, 6.55)
    .fromTo(pick('height'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.15, stagger: 0.07 }, 6.6)
    .to([...pick('casing-others'), ...pick('casing-khufu')], { opacity: 0, duration: 0.5 }, 7.1);
};

/** Fills a timeline eight scenes long, one unit of time to a scene. The scroll moves along it. */
export const pyramidTimeline = (line: Timeline, root: HTMLElement): void => {
  const pick: Pick = (name) => [...root.querySelectorAll(`[data-s="${name}"]`)];
  captions(line, pick('caption'));
  day(line, pick);
  river(line, pick);
  sledges(line, pick);
  build(line, pick, root.dataset.metre ?? '');
  family(line, pick);
  line.to({}, { duration: 0.2 }, 7.8);
};
