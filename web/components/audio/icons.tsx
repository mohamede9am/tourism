const LINE = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' } as const;

export function PlayIcon({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {playing ? (
        <path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z" />
      ) : (
        <path d="M8 4.6v14.8a.8.8 0 0 0 1.2.7l12-7.4a.8.8 0 0 0 0-1.4l-12-7.4a.8.8 0 0 0-1.2.7z" />
      )}
    </svg>
  );
}

/** A turn back or forward, with the seconds written in it. */
export function JumpIcon({ back }: { back: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <g {...LINE} strokeLinejoin="round" transform={back ? undefined : 'matrix(-1 0 0 1 32 0)'}>
        <path d="M9.4 8.6A11 11 0 1 1 5 17.4" />
        <path d="M9.8 3.6 8.8 9l5.4 1" />
      </g>
      <text x="16" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">
        10
      </text>
    </svg>
  );
}
