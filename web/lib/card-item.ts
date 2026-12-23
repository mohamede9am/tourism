import type { CardPhoto } from './card-photo';
import type { Backdrop } from './scenes';

/** A page as a card. */
export interface CardItem {
  readonly key: string;
  readonly title: string;
  readonly path: string;
  readonly note?: string;
  readonly photo?: CardPhoto | undefined;
  /** What is drawn when there is no photo. */
  readonly backdrop?: Backdrop;
}
