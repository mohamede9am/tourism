'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface RevealProps {
  readonly label: string;
  readonly drawnLabel: string;
  readonly realLabel: string;
  readonly drawing: ReactNode;
  readonly photo: ReactNode;
}

/** How much of the drawing is left when the picture reaches the middle of the window. */
const REST = 34;

/**
 * One picture, drawn on one side of a line and photographed on the other. The line moves by itself as the picture
 * comes up the window, until the visitor takes hold of it. It is a slider, so arrow keys move it too.
 */
export function Reveal({ label, drawnLabel, realLabel, drawing, photo }: RevealProps) {
  const [shown, setShown] = useState(100);
  const held = useRef(false);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(50);
      return;
    }
    const read = (): void => {
      const box = frame.current?.getBoundingClientRect();
      if (!box || held.current) return;
      // 0 as the picture's middle enters at the foot of the window, 1 when it is at the window's middle.
      const along = (window.innerHeight - (box.top + box.height / 2)) / (window.innerHeight * 0.5);
      setShown(100 - Math.min(1, Math.max(0, along)) * (100 - REST));
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, []);
  return (
    <div ref={frame} dir="ltr" className="reveal" style={{ '--shown': `${shown}%` } as CSSProperties}>
      {photo}
      <div className="reveal-drawing">{drawing}</div>
      <span className="reveal-tag" data-side="drawn" style={{ opacity: shown > 24 ? 1 : 0 }}>
        {drawnLabel}
      </span>
      <span className="reveal-tag" data-side="real" style={{ opacity: shown < 80 ? 1 : 0 }}>
        {realLabel}
      </span>
      <span className="reveal-line" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
        </svg>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(shown)}
        aria-label={label}
        onChange={(event) => {
          held.current = true;
          setShown(Number(event.target.value));
        }}
      />
    </div>
  );
}
