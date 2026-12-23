import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { PhotoImage } from '@/components/photo';
import { StaticDrawing } from '@/components/motion/static-drawing';
import { allPhotos } from '@/lib/content/images';
import { attractionById } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { Reveal } from './reveal';
import { SphinxDrawing } from './sphinx-drawing';
import './real.css';

/** The photo the drawing was traced from. The two only match while this is the one. */
const TRACED = '1568322445389-f64ac2515020';

/** The site's drawings beside the real thing: the visitor pulls the drawing off the photo it was made from. */
export function DrawnAndReal({ section }: { section: SectionCode }) {
  const photo = allPhotos().find((item) => item.file === TRACED);
  const sphinx = attractionById(section, 'sphinx');
  if (!photo) return null;
  const t = dictionary(section);
  return (
    <section className="drawn-real">
      <div>
        <h2 className="home-title">{t.drawnTitle}</h2>
        <p className="mt-4 max-w-prose leading-relaxed text-[#c9d4d9]">{t.drawnText}</p>
        {sphinx && (
          <Link
            href={pathFor(section, { type: 'attraction', slug: sphinx.text.slug })}
            className="gold-button mt-6 max-md:hidden"
          >
            {t.drawnLink}
          </Link>
        )}
      </div>
      <Reveal
        label={t.drawnSlider}
        drawnLabel={t.drawnLabel}
        realLabel={t.realLabel}
        drawing={
          <StaticDrawing className="reveal-svg">
            <SphinxDrawing />
          </StaticDrawing>
        }
        photo={<PhotoImage photo={photo} section={section} sizes="(min-width: 768px) 520px, 100vw" />}
      />
    </section>
  );
}
