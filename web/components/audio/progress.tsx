import type { CSSProperties } from 'react';
import { chapterStart, clock } from '@/lib/audio/clock';
import type { Recording } from '@/lib/audio/types';

interface ProgressProps {
  readonly recording: Recording;
  readonly time: number;
  readonly label: string;
  readonly onSeek: (seconds: number) => void;
}

/** The recording as its chapters, each as long as it lasts, with one slider over them. Time runs left to right. */
export function Progress({ recording, time, label, onSeek }: ProgressProps) {
  const { seconds, starts } = recording;
  return (
    <div dir="ltr" className="audio-progress">
      <div className="audio-parts" aria-hidden="true">
        {starts.map((_, index) => {
          const from = index === 0 ? 0 : chapterStart(recording, index);
          const length = chapterStart(recording, index + 1) - from;
          const gone = Math.min(Math.max((time - from) / length, 0), 1);
          return <i key={index} style={{ flexGrow: length, '--gone': gone } as CSSProperties} />;
        })}
      </div>
      <input
        type="range"
        min={0}
        max={Math.floor(seconds)}
        step={1}
        value={Math.floor(time)}
        aria-label={label}
        aria-valuetext={`${clock(time)} / ${clock(seconds)}`}
        onChange={(event) => onSeek(Number(event.target.value))}
      />
      <p aria-hidden="true">
        <span>{clock(time)}</span>
        <span>{clock(seconds)}</span>
      </p>
    </div>
  );
}
