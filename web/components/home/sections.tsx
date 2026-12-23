import Link from 'next/link';
import type { ReactNode } from 'react';
import { type SectionCode } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';

interface HomeSectionProps {
  readonly id?: string;
  readonly title: string;
  readonly intro?: string;
  readonly more?: { readonly label: string; readonly path: string };
  readonly children: ReactNode;
}

export function HomeSection({ id, title, intro, more, children }: HomeSectionProps) {
  return (
    <section id={id} data-reveal className={`mt-16 scroll-mt-6 first:mt-6 sm:mt-24 ${id ? '' : 'later'}`}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 className="home-title">{title}</h2>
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

interface Action {
  readonly label: string;
  readonly href: string;
}

/** The two ways on from the title: make a trip, or look at the ones we run. */
export function OpeningActions({ build, tours }: { build: Action; tours: Action }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link href={build.href} className="opening-build !mt-0">
        {build.label}
      </Link>
      <Link href={tours.href} className="py-2 font-medium underline decoration-2 underline-offset-8">
        {tours.label}
      </Link>
    </div>
  );
}
