/** A block of the old wall in front of the Sphinx: its lit face, and the shade along its foot. */
function Block({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <>
      <rect x={x} y={y} width={w - 8} height={h - 8} rx="14" fill="#c8924c" />
      <rect x={x} y={y + h * 0.62} width={w - 8} height={h * 0.38 - 8} rx="14" fill="#9c6a34" opacity="0.6" />
    </>
  );
}

/** Where the stones are in the photo, in its own pixels: [x, y, width, height]. */
const BLOCKS: readonly (readonly [number, number, number, number])[] = [
  [-20, 1240, 125, 200],
  [160, 1215, 142, 80],
  [90, 1300, 355, 82],
  [450, 1232, 126, 122],
  [1140, 1236, 320, 126],
  [575, 1172, 226, 166],
  [800, 1192, 166, 146],
  [965, 1192, 166, 146],
  [130, 1352, 216, 156],
  [345, 1378, 220, 130],
  [565, 1350, 332, 158],
  [897, 1350, 334, 154],
  [1230, 1368, 230, 132],
  [130, 1508, 216, 162],
  [346, 1508, 360, 168],
  [706, 1508, 450, 156],
  [1156, 1496, 290, 150],
];
const FALLEN: readonly (readonly [number, number, number, number])[] = [
  [530, 1622, 140, 96],
  [718, 1636, 146, 74],
  [928, 1648, 112, 78],
  [1010, 1612, 102, 98],
  [1132, 1612, 104, 80],
];

/** Lines of stone across a shape, from one height to another. */
const courses = ([from, to]: readonly [number, number], step: number): string =>
  Array.from({ length: Math.floor((to - from) / step) }, (_, n) => `M80 ${from + n * step}H1400`).join('');

/**
 * Khafre's pyramid and the Sphinx in the site's own hand, traced over the photo it stands on: the two share one frame
 * and one scale, so the drawing turns into the place it was drawn from.
 */
export function SphinxDrawing() {
  return (
    <svg viewBox="0 208 1440 1800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sphinx-sky" x2="0" y2="1">
          <stop stopColor="#3b3272" />
          <stop offset="0.45" stopColor="#c96c7c" />
          <stop offset="0.8" stopColor="#ffc98a" />
        </linearGradient>
        <clipPath id="sphinx-pyramid">
          <path d="M715 360L110 1064H1375Z" />
        </clipPath>
      </defs>
      <rect y="208" width="1440" height="900" fill="url(#sphinx-sky)" />
      <circle cx="1130" cy="600" r="150" fill="#ffe2a0" opacity="0.25" />
      <circle cx="1130" cy="600" r="78" fill="#fff0c2" />
      <g clipPath="url(#sphinx-pyramid)">
        <path d="M715 360L110 1064H860Z" fill="#dcc391" />
        <path d="M715 360L860 1064H1375Z" fill="#a9885b" />
        <path d={courses([590, 1064], 26)} stroke="#7d6a45" strokeWidth="3" opacity="0.4" />
        <path d="M715 340L500 575L600 556L690 586L770 562V340Z" fill="#fbf5e4" />
        <path d="M715 340L770 562L830 582L930 535Z" fill="#d6cbb0" />
      </g>
      <path d="M0 1058C300 1046 1100 1072 1440 1060V1300H0Z" fill="#d9b377" />
      <path d="M598 990C660 958 780 958 852 992L896 1040L906 1200H500C518 1120 524 1058 558 1018Z" fill="#d39c55" />
      <path
        d="M545 1050H893M530 1090H900M518 1130H903M508 1168H905"
        stroke="#9c6a34"
        strokeWidth="6"
        opacity="0.5"
        strokeLinecap="round"
      />
      <path
        d="M640 738C690 722 750 722 800 740C846 786 876 846 890 888C892 920 868 960 868 1012L786 986L780 930H660L650 986L560 1016C566 960 540 930 538 906C552 850 592 786 640 738Z"
        fill="#b87a35"
      />
      <path
        d="M612 782L560 892M632 850L556 926M642 906L568 966M826 782L872 880M808 850L876 922M800 906L868 964"
        stroke="#f0c477"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M642 760C690 744 750 744 798 760L801 850C796 898 776 918 720 928C668 920 648 896 643 850Z"
        fill="#eab869"
      />
      <path d="M722 747C750 747 776 752 798 760L801 850C796 898 776 918 722 928Z" fill="#b87a35" opacity="0.38" />
      <path
        d="M664 792Q686 780 706 792M738 792Q760 780 782 792M690 884Q722 896 754 884M722 806V846"
        stroke="#5a3a1a"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="686" cy="804" rx="13" ry="7" fill="#5a3a1a" />
      <ellipse cx="760" cy="804" rx="13" ry="7" fill="#5a3a1a" />
      <path d="M0 1200H1440V1700H0Z" fill="#7c5429" />
      {BLOCKS.map(([x, y, w, h]) => (
        <Block key={`${x}-${y}`} x={x} y={y} w={w} h={h} />
      ))}
      <path d="M0 1672C400 1650 1000 1700 1440 1662V2020H0Z" fill="#ecc98d" />
      <path d="M0 1840C500 1790 900 1880 1440 1830V2020H0Z" fill="#dcb271" />
      {FALLEN.map(([x, y, w, h]) => (
        <Block key={`${x}-${y}`} x={x} y={y} w={w} h={h} />
      ))}
      <path d="M722 1746L812 1682L890 1702L906 1760L850 1786H742Z" fill="#f0d49c" />
      <path d="M16 1880L60 1828L310 1816L336 1838L120 1886L40 1950Z" fill="#fff1cf" />
    </svg>
  );
}
