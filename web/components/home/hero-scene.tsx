import type { ReactNode } from 'react';
import { PyramidScene } from '@/components/story/pyramid-scene';
import '@/components/story/story.css';

interface HeroSceneProps {
  readonly title: string;
  readonly text: string;
  readonly children: ReactNode;
}

/**
 * The opening of the site: Giza at dusk, drawn, with the title in its sky. It moves with CSS alone (the light
 * settles, the boat sails by, the water runs), so the first screen costs no script and no photo.
 */
export function HeroScene({ title, text, children }: HeroSceneProps) {
  return (
    <section className="story hero-scene">
      <div className="story-sky story-sky-dusk" aria-hidden="true" />
      <div className="hero-scene-words">
        <h1>{title}</h1>
        <p>{text}</p>
        {children}
      </div>
      <div className="hero-scene-picture" aria-hidden="true">
        <PyramidScene text={{ name: '', labels: [], metre: '' }} />
      </div>
    </section>
  );
}
