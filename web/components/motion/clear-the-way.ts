/** Marks the page while a block crosses the middle of the window, so the floating buttons can step aside for it. */
export const clearTheWay = (block: HTMLElement, mark: 'data-in-story' | 'data-in-trip'): (() => void) => {
  const page = document.documentElement;
  const watcher = new IntersectionObserver(([entry]) => page.toggleAttribute(mark, entry?.isIntersecting ?? false), {
    rootMargin: '-50% 0px -50% 0px',
  });
  watcher.observe(block);
  return () => {
    watcher.disconnect();
    page.removeAttribute(mark);
  };
};
