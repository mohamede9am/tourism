import { teeth } from '@/components/opening/scenery';

/**
 * The monuments of the old city, each drawn on one line of ground and lit from the left. They are small on purpose:
 * the camera comes close to each in its own scene, and the last scene shows them all together.
 */
export const EARTH = 318;

const STONE = { light: '#efdcb0', body: '#d9bd86', shade: '#a98955', dark: '#5c4326', dome: '#c2a570' } as const;

interface Row {
  readonly from: number;
  readonly to: number;
  readonly tall: number;
  readonly foot?: number;
}

/**
 * A row of small houses: two tones of wall, a side in shade, doors and windows. Sizes follow from their number, so the
 * server and the browser draw the same street, and each row is four shapes whatever its length.
 */
export function Homes({ from, to, tall, foot = EARTH }: Row) {
  const all = Array.from({ length: Math.max(1, Math.floor((to - from) / 7)) }, (_, n) => ({
    n,
    x: from + n * 7 + ((n * 13) % 3),
    y: foot - tall * (0.55 + ((n * 37) % 11) / 20),
  }));
  const wall = (odd: number): string =>
    all
      .filter(({ n }) => n % 2 === odd)
      .map(({ x, y }) => `M${x} ${foot + 2}V${y.toFixed(1)}h7.4V${foot + 2}z`)
      .join('');
  return (
    <g>
      <path d={wall(0)} fill="#cfa66c" />
      <path d={wall(1)} fill="#ddbb84" />
      <path
        d={all.map(({ x, y }) => `M${x + 5.2} ${foot + 2}V${y.toFixed(1)}h2.2V${foot + 2}z`).join('')}
        fill="#8f6a3c"
        opacity="0.55"
      />
      <path
        d={all
          .map(({ n, x, y }) =>
            n % 4 === 1
              ? `M${x + 1.4} ${foot + 2}v-4.4q0.9 -1.3 1.8 0v4.4z`
              : `M${x + 1.2} ${(y + 2.4).toFixed(1)}h1.1v1.7h-1.1zM${x + 3.2} ${(y + 2.4).toFixed(1)}h1.1v1.7h-1.1z`,
          )
          .join('')}
        fill="#5c4326"
      />
    </g>
  );
}

/** The windows of the same row, for the night. */
export const lamps = ({ from, to, foot }: { from: number; to: number; foot: number }) =>
  Array.from({ length: Math.max(1, Math.floor((to - from) / 7)) }, (_, n) => n)
    .filter((n) => (n * 5 + from) % 3 !== 0)
    .map((n) => `M${from + n * 7 + 2 + ((n * 13) % 3)} ${foot - 3 - ((n * 7) % 4)}h1.6v2.2h-1.6z`)
    .join('');

export const arches = ({ x, count, step, foot }: { x: number; count: number; step: number; foot: number }) =>
  Array.from({ length: count }, (_, n) => {
    const left = x + n * step;
    const wide = step * 0.56;
    return `M${left} ${foot}v-4.4q0 -2.6 ${wide / 2} -3.6q${wide / 2} 1 ${wide / 2} 3.6v4.4z`;
  }).join('');

/** Ibn Tulun: a long low wall of arcades around the court, and the stair that winds around the minaret. */
export function IbnTulun({ x }: { x: number }) {
  const wall = EARTH - 14;
  return (
    <g>
      <g data-s="spiral">
        <rect x={x + 12} y={EARTH - 28} width="15" height="28" fill={STONE.body} />
        <rect x={x + 21} y={EARTH - 28} width="6" height="28" fill={STONE.shade} />
        <rect x={x + 14.5} y={EARTH - 41} width="10" height="13" fill={STONE.body} />
        <rect x={x + 20.5} y={EARTH - 41} width="4" height="13" fill={STONE.shade} />
        <path
          d={`M${x + 11.4} ${EARTH - 28}L${x + 25.4} ${EARTH - 34}v2.2L${x + 16} ${EARTH - 28}zM${x + 13.6} ${EARTH - 36}L${x + 25.2} ${EARTH - 41}v2.2L${x + 13.6} ${EARTH - 33.8}z`}
          fill="#fff1cd"
        />
        <path d={`M${x + 16} ${EARTH}v-9q2 -2.6 4 0v9z`} fill={STONE.dark} />
        <rect x={x + 16.5} y={EARTH - 47} width="6" height="6" fill={STONE.light} />
        <path d={`M${x + 16} ${EARTH - 47}a3.5 4.6 0 0 1 7 0z`} fill={STONE.dome} />
      </g>
      <g data-s="tulun">
        <rect x={x + 40} y={wall - 6} width="9" height="8" fill={STONE.body} />
        <path d={`M${x + 38.5} ${wall - 6}a6 7 0 0 1 12 0z`} fill={STONE.dome} />
        <rect x={x} y={wall} width="70" height="14" fill={STONE.body} />
        <path d={teeth([x, x + 70], wall, 1.6)} fill={STONE.body} />
        <path d={`M${x} ${wall + 2.4}h70`} stroke={STONE.light} strokeWidth="0.9" />
        <path d={arches({ x: x + 2, count: 13, step: 5.2, foot: EARTH })} fill={STONE.dark} />
      </g>
    </g>
  );
}

/** One gate of the Fatimid city: two towers and the arch between them, round or square as the real one is. */
export function Gate({ x, round, minarets = false }: { x: number; round: boolean; minarets?: boolean }) {
  const top = EARTH - 21;
  return (
    <g>
      {minarets && (
        <g data-s="minaret">
          <Minaret x={x - 6.5} foot={top} high={34} />
          <Minaret x={x + 6.5} foot={top} high={34} />
        </g>
      )}
      <g data-s="gate">
        <rect x={x - 5} y={top + 2} width="10" height="19" fill={STONE.body} />
        <path d={`M${x - 3.4} ${EARTH}v-9a3.4 4 0 0 1 6.8 0v9z`} fill={STONE.dark} />
        {[-10.5, 3.5].map((side) => (
          <g key={side}>
            <path
              d={
                round
                  ? `M${x + side} ${EARTH}V${top}q3.5 -1.6 7 0V${EARTH}z`
                  : `M${x + side} ${EARTH}V${top - 0.6}h7V${EARTH}z`
              }
              fill={STONE.light}
            />
            <rect x={x + side + 4.4} y={top} width="2.6" height="21" fill={STONE.shade} />
            <path d={teeth([x + side, x + side + 8], top, 1.2)} fill={STONE.light} />
            <path d={`M${x + side} ${top + 5}h7`} stroke={STONE.shade} strokeWidth="0.7" />
          </g>
        ))}
      </g>
    </g>
  );
}

/** Al-Azhar as it began: a court with arcades and a dome. Its minarets come with the later rulers. */
export function Azhar({ x }: { x: number }) {
  const foot = EARTH - 8;
  return (
    <g>
      <g data-s="minaret">
        <Minaret x={x + 6} foot={foot - 8} high={34} />
        <Minaret x={x + 30} foot={foot - 8} high={39} />
      </g>
      <g data-s="azhar">
        <path d={`M${x + 15} ${foot - 13}a6.5 8 0 0 1 13 0z`} fill={STONE.dome} />
        <path d={`M${x + 22.5} ${foot - 20.8}a6.5 8 0 0 1 5.5 7.8h-3.4a7 9 0 0 0 -2.1 -7.8z`} fill={STONE.shade} />
        <path d={`M${x + 21.5} ${foot - 21}v-3.4`} stroke={STONE.dark} strokeWidth="0.7" />
        <rect x={x + 14.5} y={foot - 14} width="14" height="4" fill={STONE.light} />
        <rect x={x} y={foot - 11} width="40" height="19" fill="#ecdfc4" />
        <path d={teeth([x, x + 40], foot - 11, 1.4)} fill="#ecdfc4" />
        <path d={arches({ x: x + 1.6, count: 7, step: 5.5, foot })} fill={STONE.dark} />
      </g>
    </g>
  );
}

/** A Mamluk minaret: square, then eight-sided, then round, with a balcony at each change and a bulb at the top. */
export function Minaret({ x, foot, high }: { x: number; foot: number; high: number }) {
  const at = (part: number): number => foot - high * part;
  const shaft = (half: number, from: number, to: number) => (
    <>
      <rect x={x - half} y={at(to)} width={half * 2} height={high * (to - from)} fill={STONE.light} />
      <rect x={x + half * 0.25} y={at(to)} width={half * 0.75} height={high * (to - from)} fill={STONE.shade} />
    </>
  );
  return (
    <g>
      {shaft(2.5, 0, 0.36)}
      {shaft(1.9, 0.36, 0.64)}
      {shaft(1.2, 0.64, 0.84)}
      {[0.36, 0.64].map((part, index) => (
        <path
          key={part}
          d={`M${x - 3.3 + index * 0.6} ${at(part) - 1.6}h${6.6 - index * 1.2}l-1.2 2.4h${-4.2 + index * 1.2}z`}
          fill={STONE.dome}
        />
      ))}
      <path
        d={`M${x - 1.6} ${at(0.84)}h3.2c0.8 ${-high * 0.05} 0 ${-high * 0.09} -1.6 ${-high * 0.13}c-1.6 ${high * 0.04} -2.4 ${high * 0.08} -1.6 ${high * 0.13}z`}
        fill={STONE.dome}
      />
      <path d={`M${x} ${at(0.96)}v-2.4`} stroke={STONE.dark} strokeWidth="0.6" />
    </g>
  );
}

/** Sultan Hassan: a cliff of stone cut by tall blind windows, a dome, and the tallest minaret of the old city. */
export function SultanHassan({ x }: { x: number }) {
  const top = EARTH - 33;
  return (
    <g data-s="hassan">
      <Minaret x={x + 34} foot={top + 4} high={42} />
      <Minaret x={x + 14} foot={top + 4} high={32} />
      <rect x={x + 17.5} y={top - 6} width="13" height="7" fill={STONE.body} />
      <path d={`M${x + 17} ${top - 6}c0 -10 5 -12 7 -14c2 2 7 4 7 14z`} fill={STONE.dome} />
      <path d={`M${x + 24} ${top - 20}c2 2 7 4 7 14h-4c0 -8 -1 -11 -3 -14z`} fill={STONE.shade} />
      <rect x={x} y={top} width="40" height="33" fill={STONE.body} />
      <rect x={x + 31} y={top} width="9" height="33" fill={STONE.shade} />
      <path d={`M${x - 1} ${top}h42v2.6h-42z`} fill={STONE.light} />
      <path
        d={[3, 8, 13, 18, 23].map((left) => `M${x + left} ${EARTH - 4}v-21q1.2 -2.4 2.4 0v21z`).join('')}
        fill={STONE.shade}
      />
      <path d={`M${x + 33} ${EARTH}v-20q2.5 -4 5 0v20z`} fill={STONE.dark} />
    </g>
  );
}
