import type { ReactElement } from 'react';

/**
 * A large drawing written into the page as finished markup. The browser's copy of React then has nothing to go
 * through part by part, which on a phone costs more than drawing it. For drawings only a timeline moves; one that
 * React itself changes must not use this.
 */
export async function StaticDrawing({ children, className }: { children: ReactElement; className: string }) {
  const { renderToStaticMarkup } = await import('react-dom/server');
  return <div className={className} dangerouslySetInnerHTML={{ __html: renderToStaticMarkup(children) }} />;
}
