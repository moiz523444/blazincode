import { useState } from 'react';
import './BrandMark.css';

// The three shapes of the Blazin Code "B" (exact Figma paths, 296 × 360).
const PIECES = [
  { id: 'top', d: 'M203.565 0H0V89.7391H177.6L91.3965 178.435H203.565L293.923 89.7391L203.565 0Z' },
  { id: 'bottom', d: 'M204.604 270.261V179.478L296 178.435V270.261L204.604 360H88.2807V270.261H204.604Z' },
  { id: 'left', d: 'M0 178.435L88.2807 90.7826V271.304L0 360V178.435Z' },
];

// Small sparks that burst out of the joints when the mark breaks apart.
const SPARKS = [
  { x: 92, y: 178, dx: -70, dy: -60 },
  { x: 204, y: 178, dx: 80, dy: -40 },
  { x: 88, y: 270, dx: -60, dy: 70 },
  { x: 204, y: 270, dx: 70, dy: 80 },
  { x: 150, y: 90, dx: 10, dy: -90 },
  { x: 150, y: 300, dx: -10, dy: 95 },
];

// Hover (or tap / Enter on touch & keyboard) → the B breaks into its three pieces,
// a blueprint outline of the original stays behind, and it snaps back on leave.
export default function BrandMark({ className = '', style }) {
  const [open, setOpen] = useState(false);

  return (
    <svg
      className={`bmark ${open ? 'is-open' : ''} ${className}`}
      style={style}
      viewBox="0 0 296 360"
      width="296"
      height="360"
      role="button"
      tabIndex={0}
      aria-label="Blazin Code mark — hover to break it apart"
      aria-pressed={open}
      // mouse: hover opens/closes · touch & pen: tap toggles (a tap also fires a fake
      // "enter", so only real mouse pointers use hover)
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onPointerUp={(e) => e.pointerType !== 'mouse' && setOpen((o) => !o)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setOpen((o) => !o);
        }
      }}
    >
      {/* blueprint of the assembled mark */}
      <g className="bmark__ghost" aria-hidden="true">
        {PIECES.map((p) => (
          <path key={p.id} d={p.d} pathLength="1" />
        ))}
      </g>

      <g className="bmark__sparks" aria-hidden="true">
        {SPARKS.map((s, i) => (
          <rect
            key={i}
            x={s.x - 5}
            y={s.y - 5}
            width="10"
            height="10"
            style={{ '--dx': `${s.dx}px`, '--dy': `${s.dy}px`, '--i': i }}
          />
        ))}
      </g>

      {PIECES.map((p) => (
        <path key={p.id} d={p.d} className={`bmark__piece bmark__piece--${p.id}`} />
      ))}
    </svg>
  );
}
