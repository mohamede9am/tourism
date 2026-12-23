import type { ReactNode } from 'react';
import Link from 'next/link';
import { SECTIONS, pathFor, type SectionCode } from '@siyaha/seo-core';
import { StaticDrawing } from '@/components/motion/static-drawing';
import { attractionsById } from '@/lib/content/repository';
import { OPENING, type OpeningStop, type OpeningText } from '@/lib/stories/opening';
import { CityScene } from './city-scene';
import { Loader } from './loader';
import { OpeningPlayer } from './opening-player';
import '@/components/story/story.css';
import './opening.css';

const SKIES = ['dawn', 'day', 'gold', 'dusk', 'night'] as const;

function Stop({ section, stop }: { section: SectionCode; stop: OpeningStop }) {
  return (
    <section data-s="words" className="opening-words">
      <p className="opening-when">{stop.when}</p>
      <h2>{stop.title}</h2>
      <p className="opening-text">{stop.text}</p>
      <ul className="opening-links">
        {attractionsById(section, stop.placeIds).map((place) => (
          <li key={place.id}>
            <Link prefetch={false} href={pathFor(section, { type: 'attraction', slug: place.text.slug })}>
              {place.text.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Rail({ text }: { text: OpeningText }) {
  const names = [text.start, ...text.stops.map((stop) => stop.when), text.today.when];
  return (
    <div data-rail className="opening-rail">
      {names.map((name, index) => (
        <button key={name} type="button" data-go={index} data-on={index === 0 ? '' : undefined}>
          <span>{name}</span>
        </button>
      ))}
    </div>
  );
}

/**
 * The first thing the site shows: the visitor's boat goes down the Nile from the pyramids to the city of today, and
 * a day passes on the way. The page's title is its first scene and the trip builder is where it lands.
 */
export function Opening({ section, title, text, children }: OpeningProps) {
  const words = OPENING[section];
  if (!words) return null;
  return (
    <>
      <link
        rel="preload"
        href={`/fonts/alexandria-${SECTIONS[section].dir === 'rtl' ? 'arabic' : 'latin'}.woff2`}
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
        fetchPriority="high"
      />
      <Loader label={words.loading} />
      <section data-opening aria-label={words.name} className="story opening">
        <div className="opening-stage">
          {SKIES.map((sky) => (
            <div key={sky} data-s={`sky-${sky}`} className={`story-sky opening-${sky}`} aria-hidden="true" />
          ))}
          <StaticDrawing className="opening-picture">
            <CityScene />
          </StaticDrawing>
          <div className="opening-panel">
            <div data-s="words" className="opening-words">
              <h1 data-line>{title}</h1>
              <p data-line className="opening-text">
                {text}
              </p>
              <div data-line>{children}</div>
            </div>
            {words.stops.map((stop) => (
              <Stop key={stop.id} section={section} stop={stop} />
            ))}
            <section data-s="words" className="opening-words">
              <p className="opening-when">{words.today.when}</p>
              <h2>{words.today.title}</h2>
              <p className="opening-text">{words.today.text}</p>
              <Link href="#build" className="opening-build">
                {words.build}
              </Link>
            </section>
          </div>
          <p className="opening-hint" aria-hidden="true">
            {words.scroll}
          </p>
          <Rail text={words} />
          <Link href="#build" className="opening-skip">
            {words.skip}
          </Link>
        </div>
        <OpeningPlayer />
      </section>
    </>
  );
}

interface OpeningProps {
  readonly section: SectionCode;
  readonly title: string;
  readonly text: string;
  readonly children: ReactNode;
}
