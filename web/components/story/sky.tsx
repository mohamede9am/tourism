/** Star positions are worked out from their number, so the server and the browser draw the same sky. */
const STARS = Array.from({ length: 70 }, (_, n) => ({
  x: ((n * 197) % 1500) - 550,
  y: ((n * 89) % 330) - 90,
  r: 0.5 + ((n * 7) % 5) / 5,
}));

export function Stars() {
  return (
    <g data-s="stars" fill="#fff">
      {STARS.map((star, index) => (
        <circle key={index} cx={star.x} cy={star.y} r={star.r} />
      ))}
    </g>
  );
}

/** The light catching the river: short strokes that drift with the water. */
export function Waves({ y, count = 60 }: { y: number; count?: number }) {
  return (
    <g data-s="waves" stroke="#7cc4c6" strokeWidth="1" strokeLinecap="round" opacity="0.7">
      {Array.from({ length: count }, (_, n) => (
        <path key={n} d={`M${n * 47 - 1000} ${y + ((n * 7) % 24)}h${10 + ((n * 5) % 14)}`} />
      ))}
    </g>
  );
}
