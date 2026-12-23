import type { gsap as Gsap } from 'gsap';

export type Timeline = ReturnType<typeof Gsap.timeline>;
/** The drawn parts with a given `data-s` name. */
export type Pick = (name: string) => Element[];
/** Fills a timeline one unit of time long for each scene. The scroll moves along it. */
export type StoryTimeline = (line: Timeline, root: HTMLElement) => void;

/** The time taken to pass from one caption to the next, in scenes. */
const FADE = 0.16;

/** The words of each scene: one caption leaves as the next arrives. */
export const captions = (line: Timeline, items: readonly Element[]): void => {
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

export const pickIn =
  (root: HTMLElement): Pick =>
  (name) => [...root.querySelectorAll(`[data-s="${name}"]`)];

/** Counts from nothing to a number as the reader scrolls, writing it into a drawn text. */
export const count = (line: Timeline, target: Element | undefined, by: { to: number; at: number; tail: string }) => {
  const now = { value: 0 };
  const write = (): void => {
    if (target) target.textContent = `${Math.round(now.value).toLocaleString('en-US')}${by.tail}`;
  };
  line.to(now, { value: by.to, duration: 0.8, onUpdate: write }, by.at);
};
