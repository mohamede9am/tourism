import { Fragment, type ReactNode } from 'react';
import type { SectionCode } from '@siyaha/seo-core';
import type { GalleryItem } from '@/components/gallery';
import { InfographicFigure } from '@/components/infographics';
import { PhotoFigure } from '@/components/photo';
import { RichText } from '@/components/rich-text';
import type { ArticleSection } from '@/lib/content/types';

interface BodyProps {
  readonly section: SectionCode;
  readonly sections: readonly ArticleSection[];
  /** Photos that did not fit the slider at the top: one is shown after every second section. */
  readonly breaks: readonly GalleryItem[];
  /** The line that names the article's tour. It goes after the first third of the article. */
  readonly cta: ReactNode;
}

/**
 * The article's sections in order, with the tour named once after the first third and a photo after every second
 * section while there are photos left. The reader meets the tour after seeing enough to care about it.
 */
export function ArticleBody({ section, sections, breaks, cta }: BodyProps) {
  const ctaAfter = Math.max(0, Math.ceil(sections.length / 3) - 1);
  return (
    <>
      {sections.map((part, index) => {
        const shot = index % 2 === 1 ? breaks[(index - 1) / 2] : undefined;
        return (
          <Fragment key={part.heading}>
            <section data-reveal className="mt-8">
              <h2 className="text-2xl font-semibold">{part.heading}</h2>
              {part.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed">
                  <RichText section={section} text={paragraph} />
                </p>
              ))}
              {part.figures?.map((figure) => (
                <InfographicFigure key={figure.title} figure={figure} section={section} />
              ))}
            </section>
            {index === ctaAfter && cta}
            {shot && <PhotoFigure photo={shot.photo} section={section} />}
          </Fragment>
        );
      })}
    </>
  );
}
