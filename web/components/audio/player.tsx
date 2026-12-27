'use client';

import { useEffect, useRef } from 'react';
import type { StoryId } from '@/components/story/timelines';
import { clock, spotAt, type Spot } from '@/lib/audio/clock';
import type { AudioCopy } from '@/lib/audio/copy';
import type { AudioChapter, Recording } from '@/lib/audio/types';
import { measure } from '@/lib/measure';
import { JumpIcon, PlayIcon } from './icons';
import { Progress } from './progress';
import { SaveButton } from './save-button';
import { useAudio, type AudioActs } from './use-audio';
import { useAway, useLockScreen, useStage, useTranscript } from './use-page';

interface PlayerProps {
  readonly name: string;
  readonly album: string;
  /** Said before the first press: where to stand. */
  readonly stand: string;
  readonly story: StoryId;
  readonly recording: Recording;
  readonly chapters: readonly AudioChapter[];
  /** The element that holds the written text. */
  readonly textId: string;
  readonly copy: AudioCopy;
}

interface KeysProps {
  readonly playing: boolean;
  readonly rate: number;
  readonly act: AudioActs;
  readonly copy: AudioCopy;
}

/** Players keep the same order in every language, so these run left to right on an Arabic page too. */
function Keys({ playing, rate, act, copy }: KeysProps) {
  return (
    <div dir="ltr" className="audio-keys">
      <button type="button" className="audio-rate" aria-label={`${copy.speed}: ${rate}`} onClick={act.nextRate}>
        {rate}×
      </button>
      <button type="button" className="audio-jump" aria-label={copy.back} onClick={() => act.jump(-10)}>
        <JumpIcon back />
      </button>
      <button type="button" className="audio-play" aria-label={playing ? copy.pause : copy.play} onClick={act.toggle}>
        <PlayIcon playing={playing} />
      </button>
      <button type="button" className="audio-jump" aria-label={copy.forward} onClick={() => act.jump(10)}>
        <JumpIcon back={false} />
      </button>
      <span aria-hidden="true" />
    </div>
  );
}

interface NowProps {
  readonly spot: Spot;
  readonly chapters: readonly AudioChapter[];
}

/** The chapter and the sentence being said. The same words are in the text below, to be read at any pace. */
function NowSaid({ spot, chapters }: NowProps) {
  const chapter = chapters[spot.chapter];
  return (
    <>
      <p className="audio-chapter">
        {spot.chapter + 1}/{chapters.length} {chapter?.title}
      </p>
      <p className="audio-line">{chapter?.lines[spot.line]?.text}</p>
    </>
  );
}

interface SmallProps {
  readonly playing: boolean;
  readonly title: string | undefined;
  readonly time: number;
  readonly label: string;
  readonly onPress: () => void;
}

/** The one key that stays in reach while the page is read. The other floating parts of the site make room. */
function SmallPlayer({ playing, title, time, label, onPress }: SmallProps) {
  useEffect(() => {
    const page = document.documentElement;
    page.setAttribute('data-listening', '');
    return () => page.removeAttribute('data-listening');
  }, []);
  return (
    <div className="audio-small">
      <button type="button" aria-label={label} onClick={onPress}>
        <PlayIcon playing={playing} />
      </button>
      <p>{title}</p>
      <span>{clock(time)}</span>
    </div>
  );
}

/** The player of a stop: the sentence being said, the chapters, and the keys. */
export function AudioPlayer({ name, album, stand, story, recording, chapters, textId, copy }: PlayerProps) {
  const self = useRef<HTMLDivElement>(null);
  const { ref, state, act } = useAudio(recording.seconds);
  const { playing, started, failed, time, rate } = state;
  const spot = spotAt(recording, time);
  const away = useAway(self);
  useStage({ self, audio: ref, started, story, recording, text: { chapters } });
  useTranscript(textId, { ...spot, started }, act);
  useLockScreen(started, act, { title: name, album });
  useEffect(() => {
    if (started) measure('audio_play');
  }, [started]);
  const keys = { playing, rate, act, copy };
  const small = { playing, time, onPress: act.toggle, label: playing ? copy.pause : copy.play };
  return (
    <div ref={self} className="audio-panel">
      <audio ref={ref} src={recording.src} preload="metadata" />
      <div className="audio-now" aria-hidden="true">
        {started ? (
          <NowSaid spot={spot} chapters={chapters} />
        ) : (
          <>
            <p className="audio-chapter">{copy.stand}</p>
            <p className="audio-line">{stand}</p>
          </>
        )}
      </div>
      <p role="status" className="audio-failed">
        {failed && copy.failed}
      </p>
      <Progress recording={recording} time={time} label={copy.position} onSeek={act.seek} />
      <Keys {...keys} />
      <SaveButton src={recording.src} story={story} copy={copy} />
      {away && started && <SmallPlayer {...small} title={chapters[spot.chapter]?.title} />}
    </div>
  );
}
