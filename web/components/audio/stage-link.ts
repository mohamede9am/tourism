import { TIMELINES, type StoryId } from '@/components/story/timelines';

/** The parts that move the picture. Fetched with the first press of play, or when the stop is saved. */
export const loadStage = async (story: StoryId) => {
  const [{ gsap }, { timeline }] = await Promise.all([import('gsap'), TIMELINES[story]()]);
  return { gsap, timeline };
};

interface StageLink {
  readonly root: HTMLElement;
  readonly audio: HTMLAudioElement;
  readonly story: StoryId;
  /** Where the story stands at a moment of the recording, given the moment it is finished. */
  readonly sceneAt: (seconds: number, finished: number) => number;
}

/** Ties the drawn story to the recording: whatever moves the recording, the picture follows. Returns the untying. */
export const linkStage = async ({ root, audio, story, sceneAt }: StageLink): Promise<() => void> => {
  const { gsap, timeline } = await loadStage(story);
  let untie = (): void => undefined;
  const context = gsap.context(() => {
    const line = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
    timeline(line, root);
    const finished = line.duration();
    let shown = -1;
    const follow = (): void => {
      const { currentTime } = audio;
      if (currentTime === shown) return;
      shown = currentTime;
      line.time(sceneAt(currentTime, finished));
    };
    follow();
    gsap.ticker.add(follow);
    untie = () => gsap.ticker.remove(follow);
  }, root);
  return () => {
    untie();
    context.revert();
  };
};
