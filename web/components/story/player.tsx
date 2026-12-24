'use client';

import { useEffect, useRef } from 'react';

/** The movement of each story, fetched with it. */
const TIMELINES = {
  pyramids: () => import('./pyramid-timeline'),
  tutankhamun: () => import('./tomb-timeline'),
  cairo: () => import('./cairo-timeline'),
} as const;

export type StoryId = keyof typeof TIMELINES;

const QUIET = '(prefers-reduced-motion: reduce)';

/**
 * Joins the scroll to the story drawn before it. The animation library is fetched with the first scroll, so a
 * page's first load does not carry it. The reader's scroll is never taken over: it only moves time.
 */
export function StoryPlayer({ story }: { story: StoryId }) {
  const self = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = self.current?.closest<HTMLElement>('[data-story]');
    if (!root || window.matchMedia(QUIET).matches) return;
    let stop = (): void => undefined;
    let gone = false;
    const start = async () => {
      const [{ gsap }, { ScrollTrigger }, { timeline }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        TIMELINES[story](),
      ]);
      if (gone) return;
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      const page = document.documentElement;
      const bars = [...root.querySelectorAll<HTMLElement>('[data-bar]')];
      const context = gsap.context(() => {
        const line = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
            onUpdate: ({ progress }) =>
              bars.forEach((bar, index) => {
                bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress * bars.length - index))})`;
              }),
          },
        });
        timeline(line, root);
        // The floating buttons step aside while a scene fills the screen.
        ScrollTrigger.create({
          trigger: root,
          start: 'top 55%',
          end: 'bottom 45%',
          onToggle: ({ isActive }) => page.toggleAttribute('data-in-story', isActive),
        });
      }, root);
      root.setAttribute('data-playing', '');
      stop = () => {
        context.revert();
        page.removeAttribute('data-in-story');
      };
    };
    // The first scroll is the sign that the story is wanted; a page opened part-way down starts at once.
    const begin = (): void => void start();
    if (window.scrollY > 0) begin();
    else window.addEventListener('scroll', begin, { once: true, passive: true });
    return () => {
      gone = true;
      window.removeEventListener('scroll', begin);
      stop();
    };
  }, [story]);
  return <span ref={self} hidden />;
}
