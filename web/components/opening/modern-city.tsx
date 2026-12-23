import { GROUND } from '@/components/story/pyramid-shapes';

const BASE = GROUND + 8;

/** Which windows are lit follows from their number, so every visitor sees the same evening. */
function Block({ x, wide, high, tone }: { x: number; wide: number; high: number; tone: string }) {
  const columns = Math.floor((wide - 6) / 8);
  const rows = Math.floor((high - 8) / 10);
  const lit = Array.from({ length: columns * rows }, (_, n) => n).filter((n) => (n * 7 + x * 3) % 5 < 2);
  return (
    <g>
      <rect x={x} y={BASE - high} width={wide} height={high} fill={tone} />
      <path
        d={lit
          .map((n) => `M${x + 5 + (n % columns) * 8} ${BASE - high + 7 + Math.floor(n / columns) * 10}h4v5h-4z`)
          .join('')}
        fill="#ffd98a"
        data-s="window"
      />
    </g>
  );
}

/** Cairo Tower: a lattice shaft that opens at the top like a lotus. */
function Tower({ x }: { x: number }) {
  const top = BASE - 128;
  const rows = Array.from({ length: 11 }, (_, n) => BASE - n * 11);
  return (
    <g data-s="rise">
      <path
        d={`M${x - 11} ${BASE}C${x - 6} ${BASE - 50} ${x - 6} ${top + 30} ${x - 11} ${top}H${x + 11}C${x + 6} ${top + 30} ${x + 6} ${BASE - 50} ${x + 11} ${BASE}Z`}
        fill="#7d5a6c"
      />
      <path
        d={rows
          .map((y) => `M${x - 8} ${y}L${x} ${y - 11}L${x + 8} ${y}M${x - 8} ${y - 11}L${x} ${y}L${x + 8} ${y - 11}`)
          .join('')}
        stroke="#ffc98f"
        strokeWidth="1.1"
        fill="none"
      />
      <path d={`M${x - 11} ${top}L${x - 17} ${top - 9}H${x + 17}L${x + 11} ${top}Z`} fill="#ffc98f" />
      <rect x={x - 11} y={top - 16} width="22" height="7" fill="#5c4356" />
      <path d={`M${x} ${top - 16}v-24`} stroke="#ffc98f" strokeWidth="1.6" />
      <circle cx={x} cy={top - 41} r="2.4" fill="#ff6b5e" className="opening-beacon" />
    </g>
  );
}

const BLOCKS = [
  [-330, 40, 52],
  [-286, 34, 74],
  [-248, 46, 58],
  [-198, 30, 88],
  [-164, 42, 64],
  [-118, 36, 46],
  [-78, 34, 70],
  [44, 38, 60],
  [86, 30, 92],
  [120, 44, 66],
  [168, 36, 82],
  [208, 48, 54],
  [260, 34, 76],
  [298, 44, 60],
  [346, 32, 84],
  [382, 46, 56],
  [432, 38, 72],
] as const;
const TONES = ['#33405f', '#2a3553', '#3c4768'];

/** The city today, at night, across the river. */
export function Today({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {BLOCKS.map(([left, wide, high], index) => (
        <Block key={left} x={left} wide={wide} high={high} tone={TONES[index % TONES.length] ?? '#33405f'} />
      ))}
      <Tower x={0} />
    </g>
  );
}
