import type { StoryText } from '@/lib/stories/types';
import { GoldMask } from './gold-mask';

const STEPS = 14;
const GOLDS = ['#e9bd4f', '#c9962f', '#f3d27a', '#a87424'];

/** Chests, jars and bowls, set out in three rows from the back of the room to the front. */
const TREASURE = Array.from({ length: 33 }, (_, n) => {
  const row = Math.floor(n / 11);
  return {
    x: 52 + (n % 11) * 27 + ((n * 7) % 9),
    y: 838 + row * 31,
    size: 0.78 + row * 0.16 + ((n * 5) % 4) / 14,
    kind: (n * 5 + row) % 4,
    fill: GOLDS[(n * 3 + row) % GOLDS.length] ?? '#e9bd4f',
  };
});

function Treasure({ kind, fill }: { kind: number; fill: string }) {
  if (kind === 0) {
    return (
      <>
        <path d="M-15 0V-17H15V0Z" fill={fill} />
        <path d="M-17 -17C-12 -27 12 -27 17 -17Z" fill="#8a5b1d" />
        <path d="M-15 -9H15M-6 0V-17M6 0V-17" stroke="#6b4416" strokeWidth="1.4" />
      </>
    );
  }
  if (kind === 1) {
    return (
      <>
        <path d="M-5 0C-15 -9 -13 -23 -5 -29L-7 -37H7L5 -29C13 -23 15 -9 5 0Z" fill={fill} />
        <path d="M-12 -15H12" stroke="#21507f" strokeWidth="3" />
      </>
    );
  }
  if (kind === 2) {
    return (
      <>
        <path d="M-14 -18C-13 -6 -6 -4 -3 -3L-6 0H6L3 -3C6 -4 13 -6 14 -18Z" fill={fill} />
        <ellipse cy="-18" rx="14" ry="3" fill="#6b4416" />
      </>
    );
  }
  return (
    <>
      <path d="M-11 0V-38H-8V-18H10V0H7V-13H-8V0Z" fill={fill} />
      <path d="M-9 -34H-4V-18H-9Z" fill="#b5533f" />
    </>
  );
}

/** The valley, and under it the staircase, the passage and the room, as if the hill had been cut through. */
function Hill() {
  return (
    <g data-s="camera">
      <path
        d="M-3000 340V230H-620L-430 120L-250 190L-90 60L20 150L130 96L230 190L330 120L470 210L640 130L820 230H3400V340Z"
        fill="#c08a58"
      />
      <path d="M-3000 340V280H-300L-120 200L40 270L150 214L290 288L420 240L600 300H3400V340Z" fill="#a8713f" />
      <rect x="-3000" y="338" width="6400" height="3000" fill="#6d4a30" />
      {[430, 520, 640, 770, 930, 1010].map((y, index) => (
        <path
          key={y}
          d={`M-3000 ${y}C-400 ${y + 26} 200 ${y - 30 + index * 6} 3400 ${y + 10}`}
          stroke="#5d3e28"
          strokeWidth="7"
          fill="none"
        />
      ))}
      {Array.from({ length: STEPS }, (_, n) => (
        <g key={n} data-s="step">
          <rect x={90 + n * 14} y="338" width="14.4" height={16 + n * 16} fill="#2a1c14" />
          <rect x={90 + n * 14} y={354 + n * 16} width="14.4" height="3" fill="#d8b383" />
        </g>
      ))}
      <path data-s="passage" d="M272 530H300L346 742V900H318L286 566Z" fill="#2a1c14" />
      <rect x="28" y="742" width="318" height="158" fill="#38261a" />
      <path d="M28 900H346" stroke="#d8b383" strokeWidth="3" />
      {TREASURE.map(({ x, y, size, kind, fill }, index) => (
        <g key={index} transform={`translate(${x} ${y}) scale(${size.toFixed(2)})`}>
          <g data-s="treasure">
            <Treasure kind={kind} fill={fill} />
          </g>
        </g>
      ))}
      <path data-s="sand" d="M60 340C90 326 118 328 150 340Z" fill="#dcb47c" opacity="0" />
    </g>
  );
}

/** Giza at dusk behind the glass of the museum, where the mask is now. */
function Museum() {
  return (
    <g data-s="museum">
      <defs>
        <linearGradient id="museum-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#27305e" />
          <stop offset="0.7" stopColor="#b0607a" />
          <stop offset="1" stopColor="#f0a366" />
        </linearGradient>
      </defs>
      <rect x="-3000" y="-1000" width="6400" height="1340" fill="url(#museum-sky)" />
      <path d="M-20 340L62 262L144 340ZM96 340L214 224L332 340ZM250 340L352 246L454 340Z" fill="#4b3553" />
      <path d="M-3000 -1000H3400" stroke="#fff" />
      {Array.from({ length: 24 }, (_, n) => (
        <path key={n} d={`M${n * 160 - 1720} -1000V340`} stroke="#fff" strokeWidth="2" opacity="0.22" />
      ))}
      <rect x="-3000" y="338" width="6400" height="1500" fill="#1d2a35" />
      <path d="M140 420V352H260V420Z" fill="#33434f" />
      <path d="M132 352H268" stroke="#8fa3ae" strokeWidth="4" />
    </g>
  );
}

/** As the server draws it: the mask in the museum. The player goes back to the valley and digs. */
export function TombScene({ text }: { text: StoryText }) {
  return (
    <svg
      viewBox="0 0 400 420"
      preserveAspectRatio="xMidYMax meet"
      className="story-svg"
      role="img"
      aria-label={text.name}
    >
      <defs>
        <radialGradient id="candle-light" data-s="light" gradientUnits="userSpaceOnUse" cx="322" cy="296" r="420">
          <stop offset="0" stopColor="#ffb84d" stopOpacity="0.1" />
          <stop offset="0.55" stopColor="#1a0f08" stopOpacity="0.45" />
          <stop offset="1" stopColor="#0a0605" stopOpacity="0.97" />
        </radialGradient>
      </defs>
      <circle data-s="sun" cx="318" cy="24" r="19" fill="#ffe9b0" />
      <Hill />
      <rect data-s="dark" x="-3000" y="-1000" width="6400" height="3000" fill="url(#candle-light)" opacity="0" />
      <g data-s="candle" opacity="0">
        <circle cx="322" cy="296" r="30" fill="#ffce73" opacity="0.28" />
        <path data-s="flame" d="M322 282C330 293 329 303 322 304C315 303 314 293 322 282Z" fill="#ffdf94" />
        <rect x="318" y="304" width="8" height="44" rx="2" fill="#f3ead4" />
      </g>
      <Museum />
      <g data-s="mask" transform="translate(200 188) scale(0.7)">
        <GoldMask />
      </g>
      <g data-s="measure" opacity="0">
        <path d="M330 90V349M322 90H338M322 349H338" stroke="#fff" strokeWidth="1.6" fill="none" />
        <text
          x="346"
          y="226"
          fontSize="22"
          fontWeight="700"
          fill="#fff"
          className="story-figure"
          transform="rotate(90 346 226)"
          textAnchor="middle"
        >
          54 {text.metre}
        </text>
      </g>
      <text
        data-s="days"
        x="88"
        textAnchor="middle"
        y="330"
        fontSize="34"
        fontWeight="700"
        fill="#fff"
        className="story-figure"
        opacity="0"
      />
      <text
        data-s="items"
        x="200"
        y="128"
        textAnchor="middle"
        fontSize="46"
        fontWeight="700"
        fill="#ffe3a0"
        className="story-figure"
        opacity="0"
      />
    </svg>
  );
}
