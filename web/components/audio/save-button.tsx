'use client';

import { useEffect, useState } from 'react';
import type { StoryId } from '@/components/story/timelines';
import type { AudioCopy } from '@/lib/audio/copy';
import { canSave, isSaved, savePage } from '@/lib/audio/offline';
import { loadStage } from './stage-link';

type State = 'hidden' | 'save' | 'saving' | 'saved' | 'saveFailed';

interface SaveButtonProps {
  readonly src: string;
  readonly story: StoryId;
  readonly copy: Pick<AudioCopy, 'save' | 'saving' | 'saved' | 'saveFailed'>;
}

/** Keeps the stop on the phone, for a place where the network is weak. Not shown where a browser cannot do it. */
export function SaveButton({ src, story, copy }: SaveButtonProps) {
  const [state, setState] = useState<State>('hidden');
  useEffect(() => {
    if (!canSave()) return;
    isSaved(src)
      .then((saved) => setState(saved ? 'saved' : 'save'))
      .catch(() => setState('hidden'));
  }, [src]);
  const save = async (): Promise<void> => {
    setState('saving');
    try {
      // The moving picture is fetched first, so its files are among those that are kept.
      await loadStage(story);
      await savePage(src);
      setState('saved');
    } catch {
      setState('saveFailed');
    }
  };
  const done = state === 'saving' || state === 'saved';
  return (
    <p className="audio-save" aria-live="polite">
      {state !== 'hidden' && (
        <button type="button" onClick={() => void save()} disabled={done} data-state={state}>
          {copy[state]}
        </button>
      )}
    </p>
  );
}
