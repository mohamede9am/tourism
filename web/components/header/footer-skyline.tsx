const teeth = (from: number, count: number, y: number): string =>
  Array.from({ length: count }, (_, n) => `M${from + n * 8} ${y}v-4h4v4z`).join('');

/** The way the home page sails, in one line of silhouettes: the pyramids, the fortress, the minarets, the tower. */
export function FooterSkyline() {
  return (
    <svg viewBox="0 0 800 130" preserveAspectRatio="xMidYMax slice" className="footer-skyline" aria-hidden="true">
      <circle cx="560" cy="46" r="17" fill="#ffd08a" />
      <path d="M-400 118C-200 96 0 104 200 100S640 96 1200 112V130H-400Z" fill="#2b2f5f" />
      <g fill="#0c151c">
        <path d="M40 118L104 54L168 118ZM134 118L190 62L246 118ZM12 118L42 88L72 118Z" />
        <path d="M282 118V86H308V118ZM352 118V86H378V118ZM308 118V96H352V118Z" />
        <path d="M318 98V54a5 6 0 0 1 10 0V98ZM334 98V54a5 6 0 0 1 10 0V98Z" />
        <path d="M322 48v-9h2v9zM338 48v-9h2v9z" />
        <path d="M430 118V96H540V118ZM456 96a28 26 0 0 1 56 0zM443 96V44l3-13 3 13V96zM519 96V44l3-13 3 13V96z" />
        <path d={teeth(430, 14, 96)} />
        <path d="M408 118V84h14v34zM411 84V66h8v18zM413 66a2 5 0 0 1 4 0z" />
        <path d="M590 118V82h22v36zM616 118V66h18v52zM690 118V74h20v44zM714 118V90h26v28zM744 118V62h18v56z" />
        <path d="M656 118C660 90 660 66 656 44H672C668 66 668 90 672 118ZM653 44l-4-6h30l-4 6zM663 38V16h2v22z" />
        <path d="M-400 117H1200V130H-400Z" />
      </g>
    </svg>
  );
}
