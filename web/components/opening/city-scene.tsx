import { GROUND, Plateau } from '@/components/story/pyramid-shapes';
import { Today } from './modern-city';
import { Babylon, Minarets } from './old-city';
import { Houses, Palm, STOPS, Skiff } from './scenery';

/** Drawn as one path of dots and one of dashes: hundreds of parts would cost a phone more than they show. */
const STARS = Array.from({ length: 80 }, (_, n) => `M${((n * 197) % 1700) - 650} ${((n * 89) % 620) - 420}h0`).join('');
const WAVES = Array.from(
  { length: 110 },
  (_, n) => `M${n * 41 - 1300} ${369 + ((n * 7) % 30)}h${10 + ((n * 5) % 16)}`,
).join('');

/** Far dunes: they move slower than the city, so the river seems to have depth. */
function Dunes() {
  return (
    <g data-s="far">
      <path
        d={`M-1800 ${GROUND + 6}C-1300 300 -900 322 -500 306S100 330 400 312S1100 300 1500 318S2300 296 2700 314S3500 306 4200 ${GROUND + 6}Z`}
        fill="#8a6f4a"
        opacity="0.38"
      />
    </g>
  );
}

const PALMS = [-330, -190, 26, 378, 600, 740, 1130, 1290, 1880, 2030, 2560, 2840];

/**
 * Cairo along its river, in one drawing: Giza, the fortress of Babylon, the city of minarets and the city today. As
 * the server draws it, it stands at Giza at first light. The camera and the hours belong to the timeline.
 */
export function CityScene() {
  return (
    <svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMax meet" className="opening-svg" aria-hidden="true">
      <g data-s="stars" fill="#fff" opacity="0">
        <path d={STARS} stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M322 54A17 17 0 1 0 334 80A14 14 0 0 1 322 54Z" fill="#fdf4d6" />
      </g>
      <g data-s="sun">
        <g data-s="sun-rise">
          <circle cx="70" cy="262" r="44" fill="#ffe2a0" opacity="0.22" />
          <circle cx="70" cy="262" r="19" fill="#fff0c2" />
        </g>
      </g>
      <g className="opening-birds" stroke="#1c2430" strokeWidth="1.4" fill="none" strokeLinecap="round">
        <path d="M0 0q5 -5 9 0q4 -5 9 0M26 10q4 -4 7 0q3 -4 7 0M30 -8q4 -4 7 0q3 -4 7 0" />
      </g>
      <Dunes />
      <g data-s="world">
        <path
          d={`M-3000 ${GROUND + 1}H-300C-150 322 -60 ${GROUND} 60 ${GROUND - 3}S330 ${GROUND} 420 ${GROUND}H5400V2000H-3000Z`}
          fill="#b89f6c"
        />
        <Houses x={520} count={4} tall={18} fill="#a88455" />
        <Plateau labels={[]} metre="" />
        <Babylon x={STOPS.babylon} />
        <Minarets x={STOPS.minarets} />
        <Today x={STOPS.today} />
        <path d={`M-3000 ${GROUND + 9}H5400V2000H-3000Z`} fill="#a58b5a" />
        {PALMS.map((x, index) => (
          <Palm key={x} x={x} y={GROUND + 21} size={0.5 + (index % 3) * 0.09} fill="#33402f" />
        ))}
      </g>
      <rect x="-3000" y="361" width="6400" height="60" fill="#1c7380" />
      <rect x="-3000" y="361" width="6400" height="2.5" fill="#0f5560" />
      <path data-s="waves" d={WAVES} stroke="#8ed2d2" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
      <Skiff />
      <rect data-s="dark" x="-3000" y="-1500" width="6400" height="3500" fill="#0b1430" opacity="0" />
      <g data-s="fore">
        <path d="M-4000 404C-1200 394 100 406 700 399S2600 398 6000 404V2000H-4000Z" fill="#132029" />
        {/* Only these near palms sway. */}
        {[-420, 8, 404, 760, 1220, 1640, 2050, 2500, 2960, 3400].map((x, index) => (
          <Palm key={x} x={x} y={410} size={1.05 + (index % 2) * 0.35} sway={index < 3} />
        ))}
      </g>
    </svg>
  );
}
