import type { ReactElement } from 'react';
import { GROUND, Plateau } from '@/components/story/pyramid-shapes';
import type { Backdrop, SceneId } from '@/lib/scenes';
import { Today } from './modern-city';
import { Babylon, Minarets } from './old-city';
import { Houses, Palm, Skiff } from './scenery';

const X = 200;

/** Open country far from the city: bare hills, one behind the other, and a few palms by a well. */
function Desert() {
  return (
    <>
      <path d="M-900 350C-560 214 -420 268 -250 300S20 196 130 262S330 330 470 268S760 226 1300 350Z" fill="#9c7a55" />
      <path d="M130 262C190 300 150 330 236 350H60C120 326 96 292 130 262Z" fill="#7e6044" opacity="0.5" />
      <path d="M-900 356C-300 296 -60 330 160 326S560 292 1300 356Z" fill="#b8935f" />
      <Palm x={286} y={352} size={0.8} fill="#33402f" />
      <Palm x={312} y={354} size={0.62} fill="#33402f" />
      <Palm x={52} y={354} size={0.7} fill="#33402f" />
    </>
  );
}

/** A village on the bank: the quiet scene, for pages that are about no one place. */
function Village() {
  return (
    <>
      <Houses x={-420} count={10} tall={22} fill="#a88455" />
      <Houses x={210} count={18} tall={24} fill="#a88455" />
      {[-60, 20, 96, 150, 420, 560].map((x, index) => (
        <Palm key={x} x={x} y={GROUND + 14} size={0.72 + (index % 3) * 0.14} fill="#33402f" />
      ))}
    </>
  );
}

const SCENES: Readonly<Record<SceneId, ReactElement>> = {
  giza: <Plateau labels={[]} metre="" />,
  babylon: <Babylon x={X} />,
  minarets: <Minarets x={X} />,
  today: <Today x={X} />,
  desert: <Desert />,
  river: <Village />,
};

const STARS = Array.from({ length: 70 }, (_, n) => `M${((n * 197) % 1700) - 650} ${((n * 89) % 520) - 330}h0`).join('');
const WAVES = Array.from(
  { length: 80 },
  (_, n) => `M${n * 41 - 1200} ${369 + ((n * 7) % 30)}h${10 + ((n * 5) % 16)}`,
).join('');

/** Evening pages are drawn darker, so their city sits in the same light as their sky. */
const DARK = { dawn: 0, day: 0, gold: 0, dusk: 0.12, night: 0.3 } as const;

function Light({ sky }: Pick<Backdrop, 'sky'>) {
  if (sky === 'night') {
    return (
      <g>
        <path d={STARS} stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M342 144A17 17 0 1 0 354 170A14 14 0 0 1 342 144Z" fill="#fdf4d6" />
      </g>
    );
  }
  const high = sky === 'day' ? 150 : 246;
  return (
    <g className="band-sun">
      <circle cx="74" cy={high} r="40" fill="#ffe2a0" opacity="0.22" />
      <circle cx="74" cy={high} r="18" fill="#fff0c2" />
    </g>
  );
}

/** One place of the opening's city, as a still scene with a boat going by. It moves with CSS alone. */
export function BandScene({ scene, sky }: Backdrop) {
  const dark = DARK[sky];
  return (
    <svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMax meet" className="band-svg" aria-hidden="true">
      <Light sky={sky} />
      {scene !== 'desert' && (
        <path
          d={`M-1800 ${GROUND + 6}C-900 322 -500 306 -100 318S700 300 1100 318S1800 300 2400 ${GROUND + 6}Z`}
          fill="#8a6f4a"
          opacity="0.38"
        />
      )}
      <path d={`M-3000 ${GROUND}H3400V2000H-3000Z`} fill="#b89f6c" />
      {SCENES[scene]}
      <path d={`M-3000 ${GROUND + 9}H3400V2000H-3000Z`} fill="#a58b5a" />
      <rect x="-3000" y="361" width="6400" height="60" fill="#1c7380" />
      <path d={WAVES} stroke="#8ed2d2" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
      <g className="band-boat">
        <Skiff />
      </g>
      {dark > 0 && <rect x="-3000" y="-1500" width="6400" height="3500" fill="#0b1430" opacity={dark} />}
      <path d="M-3000 404C-600 394 100 406 700 399S2000 398 3400 404V2000H-3000Z" fill="#132029" />
      <Palm x={6} y={410} size={1.15} sway />
      <Palm x={404} y={410} size={1.35} sway />
    </svg>
  );
}
