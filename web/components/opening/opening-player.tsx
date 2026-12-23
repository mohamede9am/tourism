'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import type { gsap as Gsap } from 'gsap';
import { clearTheWay } from '@/components/motion/clear-the-way';

type Context = ReturnType<typeof Gsap.context>;

const QUIET = '(prefers-reduced-motion: reduce)';
/** Long enough to read as an opening, short enough not to be a wait; never longer, however slow the network. */
const LOADER_MIN_MS = 1500;
const LOADER_MAX_MS = 3200;
export const SEEN_KEY = 'opening-seen';

const wait = (ms: number): Promise<void> => new Promise((done) => window.setTimeout(done, Math.max(0, ms)));

const remember = (): void => {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Storage may be closed to the page: the loader is then shown again, which harms nothing.
  }
};
const seen = (): boolean => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

const load = async () => {
  const [{ gsap }, { ScrollTrigger }, timeline] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('./opening-timeline'),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  return { gsap, ScrollTrigger, ...timeline };
};
type Kit = Awaited<ReturnType<typeof load>>;

/** Joins the scroll to the journey, and the row of times under it to both. */
const play = ({ gsap, journey, SCENES }: Kit, root: HTMLElement): Context => {
  const marks = [...root.querySelectorAll<HTMLElement>('[data-go]')];
  const rail = root.querySelector<HTMLElement>('[data-rail]');
  return gsap.context(() => {
    const line = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: ({ progress }) => {
          const now = Math.min(SCENES - 1, Math.floor(progress * SCENES + 0.02));
          marks.forEach((mark, index) => mark.toggleAttribute('data-on', index === now));
          rail?.style.setProperty('--gone', String(Math.min(1, (progress * SCENES) / (SCENES - 1))));
        },
      },
    });
    journey(line, root);
  }, root);
};

/** A press on a time in the row sails there. The scroll stays the visitor's own: this only asks the page to move. */
const onRail = (root: HTMLElement) => (event: MouseEvent) => {
  const mark = (event.target as Element).closest<HTMLElement>('[data-go]');
  if (!mark) return;
  const count = root.querySelectorAll('[data-go]').length;
  const length = root.offsetHeight - window.innerHeight;
  const top = root.getBoundingClientRect().top + window.scrollY;
  const part = Number(mark.dataset.go) === 0 ? 0 : (Number(mark.dataset.go) + 0.42) / count;
  window.scrollTo({ top: top + length * part, behavior: 'smooth' });
};

/**
 * The opening's movement. On a first visit it is fetched while the loader is on screen, and the loader leaves when
 * it is ready; later in the same visit there is no loader and it is fetched with the first scroll.
 */
export function OpeningPlayer() {
  const self = useRef<HTMLSpanElement>(null);
  // Before the first paint of a visit that arrives here from another page of the site.
  useLayoutEffect(() => {
    if (seen()) document.querySelector('[data-loader]')?.setAttribute('data-gone', '');
  }, []);
  useEffect(() => {
    const root = self.current?.closest<HTMLElement>('[data-opening]');
    const loader = document.querySelector<HTMLElement>('[data-loader]');
    if (!root || window.matchMedia(QUIET).matches) return;
    let context: Context | undefined;
    let gone = false;
    const begin = async (withArrival: boolean) => {
      const started = performance.now();
      const kit = await load();
      if (withArrival) {
        await Promise.race([document.fonts.ready, wait(LOADER_MAX_MS - started)]);
        await wait(LOADER_MIN_MS - performance.now());
      }
      if (gone) return;
      context = play(kit, root);
      root.setAttribute('data-playing', '');
      if (!withArrival) return;
      context.add(() => kit.arrival(kit.gsap.timeline(), root));
      loader?.setAttribute('data-leaving', '');
      remember();
    };
    const onScroll = (): void => void begin(false);
    const restore = clearTheWay(root, 'data-in-story');
    const press = onRail(root);
    root.addEventListener('click', press);
    if (loader && !loader.hasAttribute('data-gone')) void begin(true);
    else if (window.scrollY > 0) onScroll();
    else window.addEventListener('scroll', onScroll, { once: true, passive: true });
    return () => {
      gone = true;
      root.removeEventListener('click', press);
      window.removeEventListener('scroll', onScroll);
      context?.revert();
      restore();
    };
  }, []);
  return <span ref={self} hidden />;
}
