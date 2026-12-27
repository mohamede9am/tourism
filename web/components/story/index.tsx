import Link from 'next/link';
import type { ComponentType, CSSProperties } from 'react';
import type { SectionCode } from '@siyaha/seo-core';
import { cairoStory } from '@/lib/stories/cairo';
import { pyramidStory } from '@/lib/stories/pyramids';
import { tombStory } from '@/lib/stories/tutankhamun';
import type { StoryStep, StoryText, StoryTexts } from '@/lib/stories/types';
import { CairoScene } from './cairo-scene';
import { PyramidScene } from './pyramid-scene';
import { StoryPlayer } from './player';
import type { StoryId } from './timelines';
import { TombScene } from './tomb-scene';
import './story.css';

interface Story {
  readonly id: StoryId;
  readonly texts: StoryTexts;
  readonly Scene: ComponentType<{ text: StoryText }>;
  /** The skies it passes through, the opening one first; the server shows the last. */
  readonly skies: readonly ('night' | 'morning' | 'noon' | 'dusk')[];
}

/** The articles told as a story first. A new story adds its words, its scene and its timeline, and a line here. */
const STORIES: Readonly<Record<string, Story>> = {
  'how-pyramids-built': {
    id: 'pyramids',
    texts: pyramidStory,
    Scene: PyramidScene,
    skies: ['night', 'morning', 'noon', 'dusk'],
  },
  'tutankhamun-tomb-and-treasure': {
    id: 'tutankhamun',
    texts: tombStory,
    Scene: TombScene,
    skies: ['noon', 'dusk'],
  },
  'historic-cairo-thousand-years': {
    id: 'cairo',
    texts: cairoStory,
    Scene: CairoScene,
    skies: ['morning', 'noon', 'dusk', 'night'],
  },
};

function Skies({ story }: { story: Story }) {
  return story.skies.map((time) => (
    <div key={time} data-s={`sky-${time}`} className={`story-sky story-sky-${time}`} aria-hidden="true" />
  ));
}

/** What moves a story's picture from outside this folder: its timeline, and the words written inside the drawing. */
export const storyOf = (section: SectionCode, articleId: string) => {
  const story = STORIES[articleId];
  const text = story?.texts[section];
  return story && text ? { id: story.id, metre: text.metre, labels: text.labels.join('|') } : null;
};

/** A story's picture without its words, finished, for something other than the scroll to move. */
export function StoryPicture({ section, articleId }: { section: SectionCode; articleId: string }) {
  const story = STORIES[articleId];
  const text = story?.texts[section];
  if (!story || !text) return null;
  return (
    <>
      <Skies story={story} />
      <div className="story-picture">
        <story.Scene text={text} />
      </div>
    </>
  );
}

function Caption({ step }: { step: StoryStep }) {
  return (
    <li data-s="caption" className="story-caption">
      <h2 className="story-title">{step.title}</h2>
      <p className="story-text">{step.text}</p>
      {step.chips && (
        <ul className="story-chips">
          {step.chips.map((chip) => (
            <li key={chip.label}>
              <i style={{ background: chip.colour }} aria-hidden="true" />
              <b>{chip.label}</b>
              <span>{chip.note}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** The articles that open as a story, for the pages that point to them. */
export const STORY_ARTICLES = Object.keys(STORIES);

/**
 * A story that fills the screen and moves with the scroll. Its words are ordinary text in the page; for a visitor
 * who asked for reduced motion, or has no script, they are a list under a still picture.
 */
export function Story({ section, articleId }: { section: SectionCode; articleId: string }) {
  const story = STORIES[articleId];
  const text = story?.texts[section];
  if (!story || !text) return null;
  const { Scene } = story;
  return (
    <section
      data-story
      data-metre={text.metre}
      data-labels={text.labels.join('|')}
      aria-label={text.name}
      className="story"
      style={{ '--steps': text.steps.length } as CSSProperties}
    >
      <div className="story-stage">
        <Skies story={story} />
        <div className="story-bars" aria-hidden="true">
          {text.steps.map((step) => (
            <i key={step.title}>
              <b data-bar />
            </i>
          ))}
        </div>
        <Link href="#after-story" className="story-skip">
          {text.skip}
        </Link>
        <div className="story-picture">
          <Scene text={text} />
        </div>
        <ol className="story-panel">
          {text.steps.map((step) => (
            <Caption key={step.title} step={step} />
          ))}
        </ol>
      </div>
      <StoryPlayer story={story.id} />
      <span id="after-story" className="story-end" />
    </section>
  );
}
