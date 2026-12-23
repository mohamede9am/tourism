import type { CSSProperties } from 'react';

const COURSES = 6;

/** Runs as the page is read, before anything is painted: a visitor who has seen the opening does not see it again. */
const SKIP = `(function(){var l=document.currentScript.parentElement;try{if(sessionStorage.getItem('opening-seen')==='1')l.setAttribute('data-gone','')}catch(e){}})()`;

/**
 * What covers the page while the opening is fetched: a sun and a pyramid laid course by course, until there is a
 * logo to show here. It opens through the sun. The stylesheet takes it away by itself if the script never comes,
 * and it is not drawn at all without a script or for a visitor who asked for less motion.
 */
export function Loader({ label }: { label: string }) {
  return (
    <div data-loader className="loader" role="status" aria-label={label} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: SKIP }} />
      <svg viewBox="0 0 120 100" className="loader-mark" aria-hidden="true">
        <circle cx="60" cy="44" r="26" className="loader-sun" />
        {Array.from({ length: COURSES }, (_, n) => {
          const half = 46 - n * 7.4;
          return (
            <rect
              key={n}
              x={60 - half}
              y={82 - n * 8}
              width={half * 2}
              height="6.6"
              className="loader-course"
              style={{ '--i': n } as CSSProperties}
            />
          );
        })}
      </svg>
      <span className="loader-line" aria-hidden="true" />
    </div>
  );
}
