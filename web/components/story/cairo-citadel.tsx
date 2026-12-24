import { teeth } from '@/components/opening/scenery';
import { EARTH } from './cairo-shapes';

const WALL = EARTH - 50;

function Pencil({ x }: { x: number }) {
  const foot = WALL - 6;
  return (
    <g>
      <rect x={x - 1.4} y={foot - 48} width="2.8" height="48" fill="#f3e9d2" />
      <rect x={x + 0.3} y={foot - 48} width="1.1" height="48" fill="#a8967a" />
      {[18, 34].map((up) => (
        <rect key={up} x={x - 2.4} y={foot - up} width="4.8" height="1.5" fill="#cdbb98" />
      ))}
      <path d={`M${x - 1.7} ${foot - 48}l1.7 -10l1.7 10z`} fill="#8494a0" />
    </g>
  );
}

/** Muhammad Ali's mosque: one great dome over half domes, and two minarets as thin as pencils. */
function GreatMosque({ x }: { x: number }) {
  return (
    <g data-s="great-mosque">
      <Pencil x={x + 2} />
      <Pencil x={x + 44} />
      <rect x={x + 6} y={WALL - 21} width="34" height="23" fill="#eadfc6" />
      <rect x={x + 29} y={WALL - 21} width="11" height="23" fill="#b7a688" />
      <path d={`M${x + 6} ${WALL - 21}a7 7 0 0 1 14 0zM${x + 26} ${WALL - 21}a7 7 0 0 1 14 0z`} fill="#8f9fa8" />
      <rect x={x + 14} y={WALL - 28} width="18" height="7" fill="#f3e9d2" />
      <path d={`M${x + 12.5} ${WALL - 28}a10.5 12 0 0 1 21 0z`} fill="#aebbc1" />
      <path d={`M${x + 24} ${WALL - 40}a10.5 12 0 0 1 9.5 12h-5a9 14 0 0 0 -4.5 -12z`} fill="#75858f" />
      <path d={`M${x + 23} ${WALL - 40}v-5`} stroke="#5a4a30" strokeWidth="0.8" />
      <path d={[9, 14, 19, 24].map((left) => `M${x + left} ${WALL - 6}v-6q1.2 -2 2.4 0v6z`).join('')} fill="#6d5c42" />
    </g>
  );
}

const TOWERS = [0, 28, 60, 92, 122];

/** The fortress on its spur of the hills. The walls stand behind the front of the hill, so they can rise out of it. */
export function Citadel({ x }: { x: number }) {
  return (
    <g>
      <GreatMosque x={x + 40} />
      <g data-s="citadel">
        <rect x={x} y={WALL} width="132" height="24" fill="#cfae76" />
        <path d={teeth([x, x + 132], WALL, 2)} fill="#cfae76" />
        <path d={`M${x} ${WALL + 8}h132`} stroke="#a8864f" strokeWidth="0.8" />
        {TOWERS.map((left) => (
          <g key={left}>
            <path d={`M${x + left} ${WALL + 26}V${WALL - 5}q5 -1.8 10 0V${WALL + 26}z`} fill="#e3c891" />
            <rect x={x + left + 6} y={WALL - 5} width="4" height="31" fill="#a8864f" />
            <path d={teeth([x + left, x + left + 11], WALL - 5, 1.7)} fill="#e3c891" />
            <path d={`M${x + left + 3} ${WALL + 5}v4`} stroke="#5c4326" strokeWidth="1" />
          </g>
        ))}
      </g>
      <path
        d={`M${x - 62} ${EARTH + 2}C${x - 34} ${EARTH - 8} ${x - 22} ${WALL + 16} ${x - 4} ${WALL + 13}L${x + 60} ${WALL + 16}L${x + 134} ${WALL + 12}C${x + 158} ${WALL + 16} ${x + 176} ${EARTH - 10} ${x + 214} ${EARTH + 2}Z`}
        fill="#b48d58"
      />
      <path
        d={`M${x + 58} ${WALL + 16}L${x + 134} ${WALL + 12}C${x + 158} ${WALL + 16} ${x + 176} ${EARTH - 10} ${x + 214} ${EARTH + 2}H${x + 92}C${x + 98} ${EARTH - 14} ${x + 74} ${WALL + 30} ${x + 58} ${WALL + 16}Z`}
        fill="#977245"
      />
    </g>
  );
}
