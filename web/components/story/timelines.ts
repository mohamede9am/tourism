/** The movement of each story, fetched when it is first wanted. */
export const TIMELINES = {
  pyramids: () => import('./pyramid-timeline'),
  tutankhamun: () => import('./tomb-timeline'),
  cairo: () => import('./cairo-timeline'),
} as const;

export type StoryId = keyof typeof TIMELINES;
