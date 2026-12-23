import Link from 'next/link';
import type { ReactNode } from 'react';
import { pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';

interface HomeSectionProps {
  readonly title: string;
  readonly intro?: string;
  readonly more?: { readonly label: string; readonly path: string };
  readonly children: ReactNode;
}

export function HomeSection({ title, intro, more, children }: HomeSectionProps) {
  return (
    <section data-reveal className="mt-16 sm:mt-20">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
          {intro && <p className="mt-2 max-w-prose text-muted">{intro}</p>}
        </div>
        {more && (
          <Link href={more.path} className="font-medium text-accent underline underline-offset-4">
            {more.label}
          </Link>
        )}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export interface HomeLink {
  readonly key: string;
  readonly title: string;
  readonly note?: string;
  readonly path: string;
}

/** Linked cards in a grid: map themes, articles. */
export function LinkCards({ items }: { items: readonly HomeLink[] }) {
  return (
    <ul data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.key}>
          <Link
            href={item.path}
            className="lift flex h-full flex-col rounded-lg border border-line bg-paper p-5 hover:border-accent"
          >
            <span className="font-semibold">{item.title}</span>
            {item.note && <span className="mt-2 line-clamp-3 text-sm text-muted">{item.note}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Booking is a real sequence, so the steps are numbered. */
export function HowItWorks({ section }: { section: SectionCode }) {
  const t = dictionary(section);
  const steps = [
    { title: t.stepChoose, text: t.stepChooseText },
    { title: t.stepAsk, text: t.stepAskText },
    { title: t.stepGo, text: t.stepGoText },
  ];
  const number = new Intl.NumberFormat('en');
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.title} className="rounded-lg border border-line bg-paper p-6">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/10 font-semibold text-accent">
            {number.format(index + 1)}
          </span>
          <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
          <p className="mt-1 text-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function HeroActions({
  section,
  actions,
}: {
  section: SectionCode;
  actions: readonly { label: string; route: Route }[];
}) {
  return (
    <ul className="mt-8 flex flex-wrap gap-3">
      {actions.map((action, index) => (
        <li key={action.label}>
          <Link
            href={pathFor(section, action.route)}
            className={`inline-flex rounded-md px-5 py-3 font-medium ${
              index === 0 ? 'bg-accent text-paper' : 'border border-ink/25 bg-paper text-ink hover:border-ink'
            }`}
          >
            {action.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
