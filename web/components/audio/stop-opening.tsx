import type { SectionCode } from '@siyaha/seo-core';
import { brandName } from '@/components/header/site-header';
import { Breadcrumbs, type Crumb } from '@/components/seo';
import { StoryPicture, storyOf } from '@/components/story';
import { audioCopy } from '@/lib/audio/copy';
import type { AudioView } from '@/lib/audio/repository';
import { AudioPlayer } from './player';
import './audio.css';

/** The element that holds the written text, which the player marks as it goes. */
export const TEXT_ID = 'audio-text';

interface StopOpeningProps {
  readonly section: SectionCode;
  readonly stop: AudioView;
  readonly crumbs: readonly Crumb[];
}

/** The first screen of a stop is its player: the title in the sky of the drawn story, the voice under it. */
export function StopOpening({ section, stop, crumbs }: StopOpeningProps) {
  const story = storyOf(section, stop.story);
  if (!story) return null;
  const { text, recording } = stop;
  return (
    <header data-audio data-metre={story.metre} data-labels={story.labels} className="audio page-opening">
      <div className="audio-stage">
        <StoryPicture section={section} articleId={stop.story} />
      </div>
      <div className="audio-title">
        <Breadcrumbs crumbs={crumbs} />
        <h1>{text.title}</h1>
      </div>
      <AudioPlayer
        name={text.name}
        album={brandName(section)}
        stand={text.stand}
        story={story.id}
        recording={recording}
        chapters={text.chapters}
        textId={TEXT_ID}
        copy={audioCopy(section)}
      />
    </header>
  );
}
