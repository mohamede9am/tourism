import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { audioCopy, minutesOf } from '@/lib/audio/copy';
import { audioRoute, type AudioView } from '@/lib/audio/repository';
import { PlayIcon } from './icons';

interface AudioLinkProps {
  readonly section: SectionCode;
  /** Undefined when nothing is recorded about the page's subject: nothing is drawn then. */
  readonly stop: AudioView | undefined;
}

/** The way from a page about a place to the recording made for standing in front of it. */
export function AudioLink({ section, stop }: AudioLinkProps) {
  if (!stop) return null;
  const copy = audioCopy(section);
  return (
    <Link
      href={pathFor(section, audioRoute(stop.text.slug))}
      className="lift my-6 flex items-center gap-4 rounded-2xl bg-[#1c2746] p-4 text-white"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ffd08a] text-[#1c2430] [&>svg]:h-6 [&>svg]:w-6">
        <PlayIcon playing={false} />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold">
          {copy.listen}: {stop.text.name}
        </span>
        <span className="mt-0.5 block text-sm text-[#c3cbdc]">
          {copy.listenNote.replace('{minutes}', minutesOf(section, stop.recording.seconds))}
        </span>
      </span>
    </Link>
  );
}
