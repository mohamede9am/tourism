import type { ReactNode } from 'react';
import type { SectionCode } from '@siyaha/seo-core';
import { StaticDrawing } from '@/components/motion/static-drawing';
import { PhotoImage } from '@/components/photo';
import { Breadcrumbs, type Crumb } from '@/components/seo';
import type { Photo } from '@/lib/content/images';
import type { Backdrop } from '@/lib/scenes';
import { BandScene } from './band-scene';
import './opening.css';
import './page-opening.css';

/** How a page opens: its title and first lines, on a drawn scene or on a photo of the place it is about. */
export interface PageIntro {
  readonly title: string;
  readonly text?: string;
  readonly backdrop: Backdrop;
  /** A photo, when there is one, takes the place of the drawing. */
  readonly photo?: Photo | undefined;
  /** Small facts or links under the text. */
  readonly after?: ReactNode;
}

interface PageOpeningProps extends PageIntro {
  readonly section: SectionCode;
  readonly crumbs: readonly Crumb[];
}

/**
 * The opening every page shares with the home page: the same city, the same light, one screen high at most. It has no
 * script. The page's only `h1` is here, over the way back to where the page belongs.
 */
export function PageOpening({ section, crumbs, title, text, backdrop, photo, after }: PageOpeningProps) {
  return (
    <header className={`page-opening ${photo ? 'page-opening-photo' : `opening-${backdrop.sky}`}`}>
      {photo ? (
        <PhotoImage photo={photo} section={section} eager sizes="100vw" className="page-opening-image" />
      ) : (
        <StaticDrawing className="page-opening-picture">
          <BandScene {...backdrop} />
        </StaticDrawing>
      )}
      <div className="page-opening-words">
        <Breadcrumbs crumbs={crumbs} />
        <h1>{title}</h1>
        {text && <p className="page-opening-text">{text}</p>}
        {after}
      </div>
    </header>
  );
}
