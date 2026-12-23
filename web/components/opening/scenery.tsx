import { GROUND } from '@/components/story/pyramid-shapes';

/** Where the camera stops, in the drawing's units. The first two are the same plateau, from further and closer. */
export const STOPS = { giza: 200, babylon: 900, minarets: 1600, today: 2300 } as const;

const FRONDS = [-150, -115, -80, -45, -15, 195];

interface PalmProps {
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly fill?: string;
  readonly sway?: boolean;
}

export function Palm({ x, y, size, fill = '#132029', sway = false }: PalmProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} fill="none" stroke={fill} strokeLinecap="round">
      <path d="M0 0C3 -18 -2 -34 2 -52" strokeWidth="3.4" />
      <g className={sway ? 'opening-fronds' : undefined}>
        {FRONDS.map((turn) => (
          <path key={turn} d="M0 0C8 -7 18 -7 27 3" strokeWidth="2.6" transform={`translate(2 -52) rotate(${turn})`} />
        ))}
      </g>
    </g>
  );
}

/** A row of plain houses. Sizes follow from their number, so the server and the browser draw the same street. */
export function Houses({ x, count, tall = 26, fill }: { x: number; count: number; tall?: number; fill: string }) {
  return (
    <g fill={fill}>
      {Array.from({ length: count }, (_, n) => {
        const high = tall * (0.6 + ((n * 37) % 11) / 14);
        const left = x + n * 23 + ((n * 13) % 7);
        return (
          <g key={n}>
            <rect x={left} y={GROUND + 4 - high} width="21" height={high + 8} />
            <path
              d={`M${left + 5} ${GROUND + 12 - high}v5m6 -5v5m5 -5v5`}
              stroke="#fff1c4"
              strokeWidth="2"
              opacity="0.35"
              data-s="window"
            />
          </g>
        );
      })}
    </g>
  );
}

/** The top of a wall: square teeth from one x to another. */
export const teeth = ([from, to]: readonly [number, number], y: number, size = 6): string => {
  const count = Math.floor((to - from) / (size * 2));
  return Array.from({ length: count }, (_, n) => `M${from + n * size * 2} ${y}v${-size}h${size}v${size}z`).join('');
};

/** The skiff the visitor travels with: it holds its place while the city goes by. */
export function Skiff() {
  return (
    <g data-s="skiff" transform="translate(120 374)">
      <g className="opening-bob">
        <path d="M-46 -3C-28 8 28 8 48 -5C40 13 -36 14 -46 -3Z" fill="#5a3d22" />
        <path d="M-46 -3C-28 8 28 8 48 -5" stroke="#d9b877" strokeWidth="1.6" fill="none" />
        <path d="M10 2V-62" stroke="#5a3d22" strokeWidth="2" />
        <path d="M-28 -14L34 -92L12 -6Z" fill="#fbf3df" />
        <path d="M-28 -14L34 -92" stroke="#5a3d22" strokeWidth="1.6" />
      </g>
    </g>
  );
}
