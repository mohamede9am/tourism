import type { ReactNode } from 'react';
import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { Citadel } from '@/components/story/cairo-citadel';
import { Gate, Homes, Minaret, SultanHassan } from '@/components/story/cairo-shapes';
import { GoldMask } from '@/components/story/gold-mask';
import { listArticles } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import './story-doors.css';

const ROWS = 9;

/** A pyramid half built, with a block on its way up the ramp. */
function Building() {
  return (
    <svg viewBox="0 0 320 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="250" cy="62" r="24" fill="#fff0c2" className="door-sun" />
      <path d="M-40 204C60 190 240 196 360 204V320H-40Z" fill="#b89f6c" />
      {Array.from({ length: ROWS }, (_, n) => {
        const half = 104 - n * 11;
        return (
          <g key={n} className="door-course" style={{ transitionDelay: `${n * 45}ms` }}>
            <rect x={160 - half} y={188 - n * 14} width={half * 2} height="13.4" fill="#d8c494" />
            <rect x={160 + half * 0.3} y={188 - n * 14} width={half * 0.7} height="13.4" fill="#a38b60" />
          </g>
        );
      })}
      <path d="M-10 206L112 118V206Z" fill="#8f7a52" />
      <g className="door-sledge">
        <rect x="-11" y="-17" width="22" height="14" fill="#fbf5e4" />
        <rect x="-14" y="-3" width="28" height="3" rx="1.5" fill="#4a3520" />
      </g>
    </svg>
  );
}

/** The gold mask in the light of a candle. */
function Tomb() {
  return (
    <svg viewBox="0 0 320 290" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <radialGradient id="door-light">
          <stop offset="0" stopColor="#ffcf7a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffcf7a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="112" r="170" fill="url(#door-light)" className="door-light" />
      <g className="door-mask">
        <g transform="translate(160 18) scale(0.8)">
          <GoldMask />
        </g>
      </g>
    </svg>
  );
}

const MINARETS = [
  [160, 36],
  [150, 30],
  [196, 38],
  [262, 34],
] as const;

/** The old city at dusk. Its minarets come up over the roofs one after another. */
function Skyline() {
  return (
    <svg viewBox="0 0 320 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="70" cy="150" r="24" fill="#ffe2a8" className="door-sun" />
      <g transform="translate(-262 -340) scale(1.72)">
        <Citadel x={222} />
        {MINARETS.map(([x, high], index) => (
          <g key={x} className="door-minaret" style={{ transitionDelay: `${index * 110}ms` }}>
            <Minaret x={x} foot={312} high={high} />
          </g>
        ))}
        <SultanHassan x={206} />
        <Homes from={150} to={206} tall={16} />
        <Homes from={246} to={350} tall={13} />
        <Gate x={176} round minarets />
        <path d="M100 330H380V318H100Z" fill="#7a5a34" />
      </g>
    </svg>
  );
}

const DOORS: readonly { readonly articleId: string; readonly tone: string; readonly picture: ReactNode }[] = [
  { articleId: 'how-pyramids-built', tone: 'door-day', picture: <Building /> },
  { articleId: 'tutankhamun-tomb-and-treasure', tone: 'door-night', picture: <Tomb /> },
  { articleId: 'historic-cairo-thousand-years', tone: 'door-dusk', picture: <Skyline /> },
];

/** The stories of the history section, each behind its own drawing. */
export function StoryDoors({ section }: { section: SectionCode }) {
  const t = dictionary(section);
  const articles = new Map(listArticles(section, 'history').map((article) => [article.id, article]));
  return (
    <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
      {DOORS.map(({ articleId, tone, picture }) => {
        const article = articles.get(articleId);
        if (!article) return null;
        return (
          <li key={articleId} data-reveal>
            <Link
              href={pathFor(section, { type: 'historyArticle', slug: article.text.slug })}
              className={`door ${tone}`}
            >
              {picture}
              <span className="door-words">
                <strong>{article.text.title}</strong>
                <span>{t.storiesOpen}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
