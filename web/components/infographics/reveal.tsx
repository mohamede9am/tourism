'use client';

import { LazyMotion, m, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

const loadFeatures = () => import('./motion-features').then((module) => module.default);

/**
 * Fades a figure in the first time it scrolls into view. The only client code in an article: the animation engine
 * is fetched after the page is interactive, and a visitor who asked for reduced motion gets no movement at all.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <>{children}</>;
  return (
    <LazyMotion features={loadFeatures} strict>
      <m.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
