import type { StoryText } from '@/lib/stories/types';
import { Citadel } from './cairo-citadel';
import { Azhar, EARTH, Gate, Homes, IbnTulun, Minaret, SultanHassan, arches, lamps } from './cairo-shapes';
import { Stars, Waves } from './sky';

const FRONDS = [-150, -115, -80, -45, -15, 195];
const PALMS = [
  [-260, 1.1],
  [-120, 0.8],
  [-46, 1],
  [28, 0.7],
  [44, 0.9],
  [318, 0.8],
  [372, 1.05],
  [386, 0.75],
  [470, 0.9],
  [610, 1.15],
] as const;

/** The minarets the Mamluk centuries added between the great mosques, as x, foot and height. */
const MINARETS = [
  [82, 12, 38],
  [64, 8, 30],
  [134, 10, 30],
  [158, 8, 36],
  [194, 4, 34],
  [258, 4, 36],
  [274, 6, 29],
] as const;

const ROWS = {
  fustat: { from: 362, to: 440, tall: 13 },
  farther: { from: 330, to: 364, tall: 10 },
  inside: { from: 30, to: 186, tall: 16, foot: EARTH - 4 },
  between: { from: 184, to: 292, tall: 12 },
} as const;

function Dome({ x, foot, half }: { x: number; foot: number; half: number }) {
  return (
    <g>
      <rect x={x - half} y={foot - half * 1.1} width={half * 2} height={half * 1.1} fill="#d9bd86" />
      <path
        d={`M${x - half} ${foot - half}c0 ${-half * 1.4} ${half * 0.7} ${-half * 1.6} ${half} ${-half * 1.9}c${half * 0.3} ${half * 0.3} ${half} ${half * 0.5} ${half} ${half * 1.9}z`}
        fill="#c2a570"
      />
    </g>
  );
}

/** The 19th-century city: straight fronts with rows of tall windows, beside the old walls and never over them. */
function NewCity() {
  return (
    <g data-s="new-city">
      {Array.from({ length: 13 }, (_, n) => {
        const high = 24 + ((n * 11) % 5) * 3.4;
        const x = 2 - n * 21;
        const y = EARTH - high;
        const windows = Array.from(
          { length: 4 * Math.floor((high - 6) / 7) },
          (_unused, k) => `M${x + 2.6 + (k % 4) * 4.2} ${y + 4 + Math.floor(k / 4) * 7}h1.8v3.8h-1.8z`,
        ).join('');
        return (
          <g key={n}>
            <rect x={x} y={y} width="19" height={high + 2} fill={['#e9d3bb', '#d9c0b0', '#e6dcc4'][n % 3]} />
            <path d={`M${x - 0.6} ${y}h20.2v1.8h-20.2z`} fill="#fbf1de" />
            {n % 3 === 1 && <path d={`M${x + 3} ${y}q6.5 -9 13 0z`} fill="#77868c" />}
            <path d={windows} fill="#6b5a55" />
          </g>
        );
      })}
    </g>
  );
}

/** Everything the camera looks at. Each part rises out of the ground, behind the green bank drawn over it. */
function City() {
  return (
    <g data-s="camera" transform="translate(0 0) scale(1)">
      <Citadel x={208} />
      <g data-s="fustat">
        <Homes {...ROWS.fustat} />
      </g>
      <g data-s="farther">
        <Homes {...ROWS.farther} />
      </g>
      <g data-s="between">
        <Homes {...ROWS.between} />
      </g>
      {MINARETS.map(([x, up, high]) => (
        <g key={x} data-s="minaret">
          <Minaret x={x} foot={EARTH - up} high={high} />
        </g>
      ))}
      <SultanHassan x={204} />
      <IbnTulun x={284} />
      <g data-s="inside">
        <Homes {...ROWS.inside} />
      </g>
      <g data-s="minaret">
        <Dome x={72} foot={EARTH - 10} half={7} />
      </g>
      <g data-s="minaret">
        <Dome x={166} foot={EARTH - 10} half={5.5} />
      </g>
      <Azhar x={98} />
      <g data-s="wall">
        <path d={`M26 ${EARTH + 2}V${EARTH - 9}H184V${EARTH + 2}Z`} fill="#dcc391" />
        <path d={Array.from({ length: 39 }, (_, n) => `M${27 + n * 4} ${EARTH - 9}v-2h2v2z`).join('')} fill="#dcc391" />
        <path d={`M26 ${EARTH - 5}H184`} stroke="#a98955" strokeWidth="0.7" />
      </g>
      <Gate x={35} round />
      <Gate x={61} round={false} />
      <Gate x={175} round minarets />
      <NewCity />
    </g>
  );
}

function Hills() {
  return (
    <g data-s="hills" transform="translate(0 0) scale(1)">
      <path
        d={`M-3000 ${EARTH + 4}V286H-420C-300 262 -220 280 -120 272S60 250 150 262S300 236 400 250S560 272 700 262S3000 280 3400 284V${EARTH + 4}Z`}
        fill="#cda77a"
      />
      <path
        d={`M-3000 ${EARTH + 4}V300H-300C-160 288 -40 300 60 292S240 280 330 286S560 300 720 290S3000 300 3400 300V${EARTH + 4}Z`}
        fill="#bf9560"
      />
    </g>
  );
}

/** The near bank, the river, and the year standing on the water. */
function River() {
  return (
    <>
      <path
        d={`M-3000 ${EARTH}C-400 ${EARTH - 2} 0 ${EARTH + 2} 200 ${EARTH}S800 ${EARTH + 2} 3400 ${EARTH}V360H-3000Z`}
        fill="#5f7d3e"
      />
      <path d={`M-3000 ${EARTH + 9}C0 ${EARTH + 6} 300 ${EARTH + 12} 3400 ${EARTH + 8}V360H-3000Z`} fill="#48652f" />
      <g data-s="palms" fill="none" stroke="#2e4a2a" strokeLinecap="round">
        {PALMS.map(([x, size]) => (
          <g key={x} transform={`translate(${x} ${EARTH + 14}) scale(${size * 0.5})`}>
            <path d="M0 0C3 -18 -2 -34 2 -52" strokeWidth="3.4" />
            {FRONDS.map((turn) => (
              <path
                key={turn}
                d="M0 0C8 -7 18 -7 27 3"
                strokeWidth="3"
                transform={`translate(2 -52) rotate(${turn})`}
              />
            ))}
          </g>
        ))}
      </g>
      <rect x="-3000" y={EARTH + 18} width="6400" height="1700" fill="#1c7380" />
      <Waves y={EARTH + 24} />
    </>
  );
}

/** After dark each minaret carries a ring of light at its balconies: x, foot and height, as drawn above. */
const RINGS = [
  ...MINARETS,
  [104, 16, 34],
  [128, 16, 39],
  [168.5, 21, 34],
  [181.5, 21, 34],
  [238, 29, 42],
  [218, 29, 32],
] as const;

/** The lights of the night, over the darkened city. */
function Lamps() {
  return (
    <g data-s="lamps" fill="#ffd685">
      <path d={lamps({ from: 68, to: 97, foot: EARTH - 10 })} />
      <path d={lamps({ from: 140, to: 166, foot: EARTH - 10 })} />
      <path d={lamps({ from: 184, to: 292, foot: EARTH - 1 })} />
      <path d={lamps({ from: 330, to: 440, foot: EARTH - 1 })} />
      <path d={lamps({ from: -256, to: 20, foot: EARTH - 6 })} />
      <path d={lamps({ from: -256, to: 20, foot: EARTH - 14 })} />
      <path d={arches({ x: 286, count: 13, step: 5.2, foot: EARTH })} />
      <path d={arches({ x: 99.6, count: 7, step: 5.5, foot: EARTH - 8 })} />
      <path d={[35, 61, 175].map((x) => `M${x - 3.4} ${EARTH}v-9a3.4 4 0 0 1 6.8 0v9z`).join('')} />
      <path d={`M237 ${EARTH}v-20q2.5 -4 5 0v20z`} />
      <path d={[9, 14, 19, 24].map((left) => `M${248 + left} ${EARTH - 56}v-6q1.2 -2 2.4 0v6z`).join('')} />
      <path
        d={RINGS.flatMap(([x, up, high]) =>
          [0.36, 0.64].map((part) => `M${x - 2.6} ${(EARTH - up - high * part - 1.8).toFixed(1)}h5.2v1.3h-5.2z`),
        ).join('')}
      />
      <path
        d={[250, 292]
          .map((x) => `M${x - 2.2} ${EARTH - 75}h4.4v1.4h-4.4zM${x - 2.2} ${EARTH - 91}h4.4v1.4h-4.4z`)
          .join('')}
      />
    </g>
  );
}

const GATE_LABELS = [
  { x: 55, y: 244, to: 270 },
  { x: 110, y: 222, to: 270 },
  { x: 349, y: 244, to: 270 },
];

/** As the server draws it: the whole city at night. The player goes back to the empty plain and builds it. */
export function CairoScene({ text }: { text: StoryText }) {
  return (
    <svg
      viewBox="0 0 400 420"
      preserveAspectRatio="xMidYMax meet"
      className="story-svg"
      role="img"
      aria-label={text.name}
    >
      <circle data-s="sun" cx="0" cy="0" r="17" fill="#ffe9b0" transform="translate(-60 330)" opacity="0" />
      <Hills />
      <City />
      <River />
      <rect data-s="dark" x="-3000" y="-1000" width="6400" height="3000" fill="#131f52" opacity="0.62" />
      <Stars />
      <path data-s="moon" d="M346 150a16 16 0 1 0 11 26a13.6 13.6 0 1 1 -11 -26z" fill="#fff3cf" />
      <g data-s="camera" transform="translate(0 0) scale(1)">
        <Lamps />
      </g>
      <g data-s="gate-label" opacity="0" fill="#fff" fontSize="13" fontWeight="600" textAnchor="middle">
        {GATE_LABELS.map(({ x, y, to }, index) => (
          <g key={x}>
            <path d={`M${x} ${y + 5}V${to}`} stroke="#fff" strokeWidth="1" />
            <text x={x} y={y}>
              {text.labels[index]}
            </text>
          </g>
        ))}
      </g>
      <text
        data-s="year"
        x="200"
        y="400"
        textAnchor="middle"
        fontSize="58"
        fontWeight="700"
        fill="#e9fbf8"
        className="story-figure"
      >
        1979
      </text>
    </svg>
  );
}
