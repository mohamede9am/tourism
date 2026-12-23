/**
 * The three pyramids to one scale: 0.62 units to the metre. Heights are 481, 471 and 218 feet; the half widths come
 * from the ground each one covers (13.1, 11.5 and 2.9 acres). `lift` raises Khafre's onto its higher ground.
 */
export const GROUND = 340;
export const KHUFU = { x: 316, half: 71.3, high: 91, lift: 0, courses: 20 } as const;
const KHAFRE = { x: 180, half: 67, high: 89, lift: 5, courses: 20 } as const;
const MENKAURE = { x: 62, half: 33.5, high: 41, lift: 0, courses: 10 } as const;
type Shape = typeof KHUFU | typeof KHAFRE | typeof MENKAURE;

/** Where the lit face meets the one in shadow, as a part of the half width to the right of the middle. */
const RIDGE = 0.3;

/** One course of blocks: the lit face, the face in shadow, and the joints between the blocks. */
function Course({ shape, index }: { shape: Shape; index: number }) {
  const tall = shape.high / shape.courses;
  const half = shape.half * (1 - (index + 0.4) / shape.courses);
  const y = GROUND - shape.lift - tall * (index + 1);
  const left = shape.x - half;
  const ridge = shape.x + half * RIDGE;
  // Joints stand on one grid for the whole pyramid, moved half a block on every other course, as in a wall.
  const block = tall * 1.9;
  const offset = index % 2 ? block / 2 : 0;
  const reach = Math.floor((half - offset) / block);
  const joints = Array.from({ length: Math.max(0, reach * 2 + 1) }, (_, n) => {
    const x = shape.x + offset + (n - reach) * block;
    return `M${x.toFixed(1)} ${y}v${tall}`;
  });
  return (
    <g data-s="course">
      <rect x={left} y={y} width={ridge - left} height={tall + 0.2} fill="#cdb98c" />
      <rect x={ridge} y={y} width={shape.x + half - ridge} height={tall + 0.2} fill="#a38b60" />
      <path d={joints.join('')} stroke="#7d6a45" strokeWidth="0.35" opacity="0.55" />
      <path d={`M${left} ${y}H${shape.x + half}`} stroke="#efe2bf" strokeWidth="0.4" opacity="0.7" />
    </g>
  );
}

/** The smooth outer face, down to `part` of the height from the top: 1 is the whole pyramid, 0.22 a cap. */
function Casing({ shape, part = 1 }: { shape: Shape; part?: number }) {
  const top = GROUND - shape.lift - shape.high - 2.5;
  // A little wider than the courses, so no step shows past the smooth face.
  const half = shape.half * part * 1.035;
  const foot = top + (shape.high + 2.5) * part;
  const ridge = shape.x + half * RIDGE;
  return (
    <>
      <path d={`M${shape.x} ${top}L${shape.x - half} ${foot}H${ridge}Z`} fill="#f8f4e8" />
      <path d={`M${shape.x} ${top}L${shape.x + half} ${foot}H${ridge}Z`} fill="#d3cbb4" />
    </>
  );
}

function Pyramid({ shape, id, cap = false }: { shape: Shape; id: string; cap?: boolean }) {
  return (
    <g data-s={id}>
      {Array.from({ length: shape.courses }, (_, index) => (
        <Course key={index} shape={shape} index={index} />
      ))}
      {cap && <Casing shape={shape} part={0.24} />}
    </g>
  );
}

const label = (shape: Shape) => ({ x: shape.x, y: GROUND - shape.lift - shape.high });

/** The plateau with everything that stands on it. It is one group, so the camera can move in and out of it. */
export function Plateau({ labels, metre }: { labels: readonly string[]; metre: string }) {
  const heights = [147, 144, 66];
  const shapes = [KHUFU, KHAFRE, MENKAURE];
  return (
    <g data-s="camera">
      <Pyramid shape={MENKAURE} id="menkaure" />
      <Pyramid shape={KHAFRE} id="khafre" cap />
      <Pyramid shape={KHUFU} id="khufu" />
      <clipPath id="casing-sweep">
        <rect data-s="sweep" x={KHUFU.x - KHUFU.half - 4} y="240" width={KHUFU.half * 2 + 8} height="101" />
      </clipPath>
      <g data-s="casing-khufu" clipPath="url(#casing-sweep)" opacity="0">
        <Casing shape={KHUFU} />
      </g>
      <g data-s="casing-others" opacity="0">
        <Casing shape={KHAFRE} />
        <Casing shape={MENKAURE} />
      </g>
      <polygon data-s="ramp" points="205,340 273,304 273,340" fill="#8f7a52" opacity="0" />
      {[0, 1, 2].map((index) => (
        <g key={index} data-s="sledge" opacity="0">
          <rect x="-7" y="-2" width="14" height="1.6" rx="0.8" fill="#5b4327" />
          <rect x="-5" y="-9" width="10" height="7" fill="#efe6cc" stroke="#8f7a52" strokeWidth="0.4" />
        </g>
      ))}
      <path data-s="measure" d="M393 340V249" stroke="#fff" strokeWidth="0.9" strokeDasharray="2.4 2" opacity="0" />
      {labels.length > 0 &&
        shapes.map((shape, index) => (
          <g key={shape.x} data-s="height" textAnchor="middle" className="story-figure" fill="#fff">
            <text x={label(shape).x} y={label(shape).y - 24} fontSize="11">
              {labels[index]}
            </text>
            <text x={label(shape).x} y={label(shape).y - 7} fontSize="15" fontWeight="700">
              {heights[index]} {metre}
            </text>
          </g>
        ))}
    </g>
  );
}
