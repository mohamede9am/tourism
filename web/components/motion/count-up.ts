import { animate } from 'motion';
import { counted, wordsAt } from '@/lib/count';

const SECONDS = 1.1;

/** Runs the number in an element up to its value, once, and leaves the words exactly as the page was written. */
export const countUp = (element: HTMLElement): void => {
  const text = element.textContent ?? '';
  const number = counted(text);
  if (!number) return;
  // The box keeps the width of the finished words, so nothing beside it moves while the number runs.
  element.style.minWidth = `${element.offsetWidth}px`;
  void animate(0, 1, {
    duration: SECONDS,
    ease: [0.16, 1, 0.3, 1],
    onUpdate: (share) => {
      element.textContent = wordsAt(number, share);
    },
    onComplete: () => {
      element.textContent = text;
      element.style.minWidth = '';
    },
  });
};
