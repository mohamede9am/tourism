import type { StoryText } from '@/lib/stories/types';
import { GROUND, Plateau } from './pyramid-shapes';

/** Star positions are worked out from their number, so the server and the browser draw the same sky. */
const STARS = Array.from({ length: 70 }, (_, n) => ({
  x: ((n * 197) % 1500) - 550,
  y: ((n * 89) % 330) - 90,
  r: 0.5 + ((n * 7) % 5) / 5,
}));

const FRONDS = [-150, -115, -80, -45, -15, 195];

function Palm({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} fill="none" stroke="#132029" strokeLinecap="round">
      <path d="M0 0C3 -18 -2 -34 2 -52" strokeWidth="3.4" />
      {FRONDS.map((turn) => (
        <path key={turn} d="M0 0C8 -7 18 -7 27 3" strokeWidth="2.6" transform={`translate(2 -52) rotate(${turn})`} />
      ))}
    </g>
  );
}

/** The boat that carries white stone from Tura to Giza. */
function Boat() {
  return (
    <g data-s="boat" transform="translate(236 372)">
      <path d="M-46 -3C-28 8 28 8 48 -5C40 13 -36 14 -46 -3Z" fill="#6b4a2a" />
      <path d="M-46 -3C-28 8 28 8 48 -5" stroke="#d9b877" strokeWidth="1.6" fill="none" />
      <path d="M6 2V-58" stroke="#6b4a2a" strokeWidth="2" />
      <path d="M4 -56C-26 -48 -30 -22 -22 -8L4 -6Z" fill="#f4ead2" />
      {[14, 25].map((x) => (
        <rect key={x} x={x} y="-8" width="10" height="9" fill="#f8f4e8" stroke="#b9ae90" strokeWidth="0.6" />
      ))}
    </g>
  );
}

/**
 * The whole picture as the server draws it: Giza as it stands today, at dusk. The player takes it back to an empty
 * plateau and builds it as the reader scrolls. The drawing is 400 wide and spills over its box on wide screens.
 */
export function PyramidScene({ text }: { text: Pick<StoryText, 'name' | 'labels' | 'metre'> }) {
  return (
    <svg
      viewBox="0 0 400 420"
      preserveAspectRatio="xMidYMax meet"
      className="story-svg"
      role="img"
      aria-label={text.name}
    >
      <g data-s="stars" fill="#fff">
        {STARS.map((star, index) => (
          <circle key={index} cx={star.x} cy={star.y} r={star.r} />
        ))}
      </g>
      <circle data-s="sun" cx="0" cy="0" r="17" fill="#ffe9b0" transform="translate(70 250)" />
      <path
        d={`M-3000 ${GROUND + 1}H-300C-150 322 -60 ${GROUND} 60 ${GROUND - 3}S330 ${GROUND} 420 ${GROUND}S700 318 3400 ${GROUND}V2000H-3000Z`}
        fill="#b89f6c"
      />
      <path
        d={`M-3000 ${GROUND + 9}C0 ${GROUND + 1} 200 ${GROUND + 15} 3400 ${GROUND + 5}V2000H-3000Z`}
        fill="#a58b5a"
      />
      <Plateau labels={text.labels} metre={text.metre} />
      <rect x="-3000" y="362" width="6400" height="36" fill="#1c7380" />
      <g data-s="waves" stroke="#7cc4c6" strokeWidth="1" strokeLinecap="round" opacity="0.7">
        {Array.from({ length: 60 }, (_, n) => (
          <path key={n} d={`M${n * 47 - 1000} ${369 + ((n * 7) % 24)}h${10 + ((n * 5) % 14)}`} />
        ))}
      </g>
      <Boat />
      <path d="M-3000 396C-200 388 100 398 400 392S1200 390 3400 396V2000H-3000Z" fill="#132029" />
      <Palm x={26} y={400} size={0.95} />
      <Palm x={378} y={400} size={0.75} />
      <Palm x={-170} y={400} size={1.2} />
      <Palm x={590} y={400} size={1.05} />
      <rect data-s="dark" x="-3000" y="-1000" width="6400" height="3000" fill="#0b1424" opacity="0.18" />
      <text
        data-s="counter"
        x="200"
        y="112"
        textAnchor="middle"
        fontSize="42"
        fontWeight="700"
        fill="#fff"
        className="story-figure"
        opacity="0"
      >
        0 {text.metre}
      </text>
    </svg>
  );
}
