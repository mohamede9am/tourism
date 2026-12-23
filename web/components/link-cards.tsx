import Link from 'next/link';
import type { CardItem } from '@/lib/card-item';
import { CardArt } from './card-art';

/** Links to pages as cards with a picture: in a grid, and on a phone in one row to swipe unless `stack` is set. */
interface LinkCardsProps {
  readonly items: readonly CardItem[];
  /** One under another on a phone, for a page that is only this list. */
  readonly stack?: boolean;
  /** Two in a row, for the narrow column of an article. */
  readonly compact?: boolean;
}

export function LinkCards({ items, stack = false, compact = false }: LinkCardsProps) {
  return (
    <ul
      data-stagger
      className={`${stack ? 'grid gap-4' : 'swipe-row'} sm:grid-cols-2 ${compact ? '' : 'lg:grid-cols-3'}`}
    >
      {items.map((item) => (
        <li key={item.key}>
          <Link
            href={item.path}
            className="lift group flex h-full flex-col overflow-hidden rounded-2xl bg-paper shadow-[0_1px_2px_rgb(var(--ink)/0.12)]"
          >
            <span className="block aspect-[16/10] overflow-hidden bg-line">
              {item.photo ? (
                <img
                  src={item.photo.src}
                  srcSet={item.photo.srcSet}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 80vw"
                  width={item.photo.width}
                  height={item.photo.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              ) : (
                <CardArt {...(item.backdrop ?? { scene: 'river', sky: 'gold' })} id={item.key} />
              )}
            </span>
            <span className="flex flex-1 flex-col p-5">
              <span className="text-lg font-semibold leading-snug">{item.title}</span>
              {item.note && (
                <span className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{item.note}</span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
