import { GROUND } from '@/components/story/pyramid-shapes';
import { Houses, teeth } from './scenery';

const BASE = GROUND + 8;

/** A round tower of the fortress: courses of pale stone between bands of red brick. */
function RoundTower({ x, high }: { x: number; high: number }) {
  const bands = Math.floor(high / 15);
  return (
    <g>
      <rect x={x - 34} y={BASE - high} width="68" height={high} fill="#dcc391" />
      {Array.from({ length: bands }, (_, n) => (
        <rect key={n} x={x - 34} y={BASE - high + 6 + n * 15} width="68" height="5" fill="#a9573c" />
      ))}
      <rect x={x + 8} y={BASE - high} width="26" height={high} fill="#5b3420" opacity="0.28" />
      <path d={`M${x - 8} ${BASE}v-20a8 8 0 0 1 16 0v20z`} fill="#4a2c1b" />
    </g>
  );
}

function BellTower({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 9} y={BASE - 128} width="18" height="128" fill="#f1e4c8" />
      <rect x={x + 2} y={BASE - 128} width="7" height="128" fill="#c9b48c" />
      <path d={`M${x - 4} ${BASE - 104}v-9a4 4 0 0 1 8 0v9z`} fill="#6d4a30" />
      <path d={`M${x - 11} ${BASE - 128}h22l-4 -7h-14z`} fill="#c9b48c" />
      <path d={`M${x - 7} ${BASE - 135}a7 9 0 0 1 14 0z`} fill="#a9573c" />
      <path d={`M${x} ${BASE - 144}v-11m-3.5 7h7`} stroke="#5a3d22" strokeWidth="1.8" />
    </g>
  );
}

/** Old Cairo: the fortress of Babylon with the Hanging Church's two bell towers behind it. */
export function Babylon({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <Houses x={-330} count={8} fill="#a88455" />
      <Houses x={120} count={9} fill="#a88455" />
      <g data-s="rise">
        <BellTower x={-26} />
        <BellTower x={34} />
        <rect x="-17" y={BASE - 92} width="42" height="92" fill="#e6d5b2" />
        <path d={`M-17 ${BASE - 92}h42l-21 -15z`} fill="#c9b48c" />
        <path d={`M-9 ${BASE - 56}v-14a5 5 0 0 1 10 0v14zM7 ${BASE - 56}v-14a5 5 0 0 1 10 0v14z`} fill="#6d4a30" />
      </g>
      <rect x="-130" y={BASE - 42} width="264" height="42" fill="#c9a872" />
      <path d={teeth([-130, 134], BASE - 42)} fill="#c9a872" />
      <path d={`M-130 ${BASE - 26}h264M-130 ${BASE - 11}h264`} stroke="#a9573c" strokeWidth="4" />
      <RoundTower x={-88} high={72} />
      <RoundTower x={92} high={72} />
    </g>
  );
}

/** The minaret of Ibn Tulun: a square base, a round shaft, and the stair that winds around the outside. */
function SpiralMinaret({ x }: { x: number }) {
  const y = BASE - 58;
  return (
    <g>
      <rect x={x - 19} y={y} width="38" height="58" fill="#d8bd87" />
      <rect x={x + 5} y={y} width="14" height="58" fill="#9c7c4c" />
      <path d={`M${x - 11} ${BASE - 18}v-18a5 5 0 0 1 10 0v18z`} fill="#6d5230" />
      <rect x={x - 12} y={y - 34} width="24" height="34" fill="#d8bd87" />
      <rect x={x + 3} y={y - 34} width="9" height="34" fill="#9c7c4c" />
      <path
        d={`M${x - 21} ${y}C${x - 10} ${y - 10} ${x + 14} ${y - 8} ${x + 16} ${y - 16}S${x - 14} ${y - 22} ${x - 14} ${y - 32}`}
        stroke="#f0dcae"
        strokeWidth="4.5"
        fill="none"
      />
      <rect x={x - 7} y={y - 50} width="14" height="16" fill="#e4cc98" />
      <path d={`M${x - 8} ${y - 50}a8 11 0 0 1 16 0z`} fill="#b99a63" />
    </g>
  );
}

function PencilMinaret({ x, foot }: { x: number; foot: number }) {
  return (
    <g>
      <rect x={x - 3.4} y={foot - 104} width="6.8" height="104" fill="#e9dcc0" />
      <rect x={x + 0.6} y={foot - 104} width="2.8" height="104" fill="#a8967a" />
      {[38, 72].map((up) => (
        <rect key={up} x={x - 5.6} y={foot - up} width="11.2" height="3.4" fill="#cdbb98" />
      ))}
      <path d={`M${x - 3.8} ${foot - 104}L${x} ${foot - 128}L${x + 3.8} ${foot - 104}Z`} fill="#6f7f86" />
    </g>
  );
}

/** The Citadel on its hill, with the domes and the two thin minarets of Muhammad Ali's mosque over the wall. */
function Citadel({ x }: { x: number }) {
  const wall = BASE - 46;
  return (
    <g transform={`translate(${x} 0)`}>
      <path
        d={`M-170 ${BASE + 4}C-120 ${BASE - 10} -112 ${wall + 14} -84 ${wall + 10}H104C140 ${wall + 14} 150 ${BASE - 8} 210 ${BASE + 4}Z`}
        fill="#a8804e"
      />
      <g data-s="rise">
        <PencilMinaret x={-40} foot={wall - 16} />
        <PencilMinaret x={48} foot={wall - 16} />
        <rect x="-32" y={wall - 48} width="72" height="50" fill="#dccdab" />
        <path d={`M-32 ${wall - 48}a18 16 0 0 1 36 0zM4 ${wall - 48}a18 16 0 0 1 36 0z`} fill="#8b9aa0" />
        <rect x="-15" y={wall - 64} width="38" height="17" fill="#e9dcc0" />
        <path d={`M-18 ${wall - 64}a22 24 0 0 1 44 0z`} fill="#a3b0b4" />
        <path d={`M8 ${wall - 88}a18 24 0 0 1 18 24h-10a14 22 0 0 0 -8 -24z`} fill="#6f7f86" />
        <path d={`M4 ${wall - 88}v-10`} stroke="#5a4a30" strokeWidth="1.6" />
      </g>
      <rect x="-92" y={wall - 20} width="204" height="36" fill="#cfae76" />
      <path d={teeth([-92, 112], wall - 20, 5)} fill="#cfae76" />
      {[-92, -10, 82].map((left) => (
        <g key={left}>
          <rect x={left} y={wall - 32} width="30" height="50" fill="#dcc08a" />
          <rect x={left + 18} y={wall - 32} width="12" height="50" fill="#a8864f" />
          <path d={teeth([left, left + 32], wall - 32, 4)} fill="#dcc08a" />
        </g>
      ))}
    </g>
  );
}

/** Islamic Cairo: Ibn Tulun's mosque and the Citadel, with the old streets between them. */
export function Minarets({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <Houses x={-380} count={8} tall={34} fill="#9a784a" />
      <Houses x={250} count={9} tall={34} fill="#9a784a" />
      <Citadel x={86} />
      <rect x="-176" y={BASE - 34} width="132" height="34" fill="#cdb07a" />
      <path d={teeth([-176, -44], BASE - 34, 5)} fill="#cdb07a" />
      <path
        d={Array.from({ length: 7 }, (_, n) => `M${-168 + n * 18} ${BASE}v-14a5 6 0 0 1 10 0v14z`).join('')}
        fill="#7d5f38"
      />
      <SpiralMinaret x={-112} />
      <Houses x={-46} count={5} tall={20} fill="#8a6a40" />
    </g>
  );
}
