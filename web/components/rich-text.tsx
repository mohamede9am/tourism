import Link from 'next/link';
import type { SectionCode } from '@siyaha/seo-core';
import { resolveInline } from '@/lib/content/inline';

/** Article text with its inline links (see `lib/content/inline.ts`). */
export function RichText({ section, text }: { section: SectionCode; text: string }) {
  return (
    <>
      {resolveInline(section, text).map((part, index) =>
        part.href ? (
          <Link key={index} href={part.href} className="text-accent underline underline-offset-4">
            {part.text}
          </Link>
        ) : (
          part.text
        ),
      )}
    </>
  );
}
