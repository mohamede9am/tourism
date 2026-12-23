const GOLD = '#e9bd4f';
const LAPIS = '#21507f';

const CLOTH = 'M0 0C34 0 56 22 60 62L88 168C78 178 62 182 46 180L44 126H0Z';

/** One side of the mask; the other is the same drawing turned over. `clip` must be its own for each side. */
function Side({ clip, dim }: { clip: string; dim: boolean }) {
  return (
    <>
      <path d="M0 150H58C92 172 104 200 100 236H0Z" fill="#c9962f" />
      {[186, 200, 214, 228].map((y, index) => (
        <path
          key={y}
          d={`M0 ${y}C40 ${y} 72 ${y - 8} 104 ${y - 26}`}
          stroke={index % 2 ? '#b5533f' : LAPIS}
          strokeWidth="6"
          fill="none"
          clipPath={`url(#${clip}-chest)`}
        />
      ))}
      <clipPath id={`${clip}-chest`}>
        <path d="M0 150H58C92 172 104 200 100 236H0Z" />
      </clipPath>
      <clipPath id={clip}>
        <path d={`${CLOTH}M24 120H50L54 226H20Z`} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect width="104" height="230" fill={GOLD} />
        {Array.from({ length: 20 }, (_, n) => (
          <path
            key={n}
            d={`M0 ${4 + n * 12}C30 ${2 + n * 12} 60 ${7 + n * 12} 104 ${20 + n * 12}`}
            stroke={LAPIS}
            strokeWidth="5"
            fill="none"
          />
        ))}
      </g>
      <path d="M0 110H30L26 160H0Z" fill="#a97a22" />
      <ellipse cx="42" cy="86" rx="6" ry="11" fill="#d9a83c" />
      <path d="M0 30C32 30 42 50 41 82C40 110 22 130 0 134Z" fill={dim ? '#e3b548' : '#f6d57a'} />
      <path d="M0 30C32 30 42 46 42 62" stroke="#fbe6a6" strokeWidth="4" fill="none" />
      <path d="M9 65C17 57 31 57 38 65" stroke={LAPIS} strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <path d="M10 76C16 69 28 69 35 77C28 82 17 82 10 76Z" fill="#fff" stroke={LAPIS} strokeWidth="2.6" />
      <path d="M35 77L46 79" stroke={LAPIS} strokeWidth="3" strokeLinecap="round" />
      <circle cx="22" cy="76" r="4.4" fill="#1a1512" />
      <path d="M0 72C3 84 5 92 8 98C6 102 3 102 0 102Z" fill="#d3a036" opacity="0.75" />
      <path d="M0 112C5 109 10 110 14 113C10 119 5 120 0 120Z" fill="#bd8528" />
      <path d="M0 132H7L9 186C6 192 3 193 0 193Z" fill={LAPIS} />
      {[142, 152, 162, 172, 182].map((y) => (
        <path key={y} d={`M0 ${y}H9`} stroke={GOLD} strokeWidth="2.2" />
      ))}
    </>
  );
}

/** The funerary mask of Tutankhamun, drawn simply: striped headcloth, collar and beard. 236 units high from 0. */
export function GoldMask() {
  return (
    <>
      <Side clip="mask-a" dim />
      <g transform="scale(-1 1)">
        <Side clip="mask-b" dim={false} />
      </g>
      <path d="M-4 36C-8 24 -5 12 0 8C5 12 8 24 4 36Z" fill="#fbe6a6" stroke="#a97a22" strokeWidth="1" />
    </>
  );
}
