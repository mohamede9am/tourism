import Link from 'next/link';
import type { HomeQuestion } from '@/lib/home-data';

/**
 * The first questions of a trip, each with the short answer its guide opens with. A native disclosure: it opens
 * and closes without any script, the keyboard works, and the answers are in the page for anyone who searches it.
 */
export function HomeQuestions({ items, more }: { items: readonly HomeQuestion[]; more: string }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-paper">
      {items.map((item, index) => (
        <details key={item.id} className="group" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              aria-hidden="true"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-xl leading-none text-accent transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="px-5 pb-5">
            <p className="max-w-prose leading-relaxed text-muted">{item.answer}</p>
            <Link
              href={item.path}
              className="mt-2 inline-block py-1 font-medium text-accent underline underline-offset-4"
            >
              {more}
            </Link>
          </div>
        </details>
      ))}
    </div>
  );
}
