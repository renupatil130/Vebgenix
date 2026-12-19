import { memo, useRef, useState } from 'react';
import { ArrowLeftRight, Layers as LayerIcon, MoveHorizontal, Package } from 'lucide-react';
import './MotionDemos.css';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// Each pair is [shipped, packing]. Display totals always follow the selected sample.
const weeks = [
  [[28, 8], [44, 11], [32, 4], [50, 9], [41, 7], [56, 12], [22, 9]],
  [[16, 4], [38, 8], [50, 14], [28, 9], [47, 6], [34, 9], [28, 7]],
];

export function Orders() {
  const [week, setWeek] = useState(0);
  const [day, setDay] = useState(null);
  const values = weeks[week];
  const [shipped, packing] = day === null
    ? values.reduce(([s, p], [a, b]) => [s + a, p + b], [0, 0])
    : values[day];

  return (
    <div className="dispatch-preview">
      <div className="dispatch">
        <div className="dispatch-header">
          <span><Package size={19} aria-hidden="true" /> Sample orders</span>
          <button type="button" onClick={() => setWeek(1 - week)}>
            {week ? 'Last week' : 'This week'} <ArrowLeftRight size={14} aria-hidden="true" />
          </button>
        </div>
        <div className="dispatch-stats" aria-live="polite" aria-atomic="true">
          <strong key={week + '-' + day}>
            {shipped + packing} <span>{day === null ? 'orders' : days[day]}</span>
          </strong>
          <span>Shipped {shipped}</span>
          <span>Packing {packing}</span>
        </div>
        <div className="dispatch-chart" role="group" aria-label="Daily orders. Select the same day again for the whole week.">
          {values.map(([sent, open], i) => (
            <button
              type="button"
              key={days[i]}
              style={{ '--day': i }}
              onClick={() => setDay(i === day ? null : i)}
              aria-pressed={i === day}
              aria-label={days[i] + ', ' + sent + ' shipped, ' + open + ' packing'}
            >
              <span className="dispatch-column">
                <span style={{ height: open * 1.35 + '%' }} />
                <span style={{ height: sent * 1.35 + '%' }} />
              </span>
              {days[i]}
            </button>
          ))}
        </div>
        <button type="button" className="dispatch-reset" disabled={day === null} onClick={() => setDay(null)}>
          {day === null ? 'Select a day for details' : 'Show weekly total'}
        </button>
      </div>
    </div>
  );
}

const Circuit = memo(function Circuit({ level }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="currentColor">
      {[0, 90, 180, 270].map((angle) => (
        <g key={angle} transform={'rotate(' + angle + ' 100 100)'}>
          <circle cx="18" cy="18" r="4" strokeWidth="2" />
          <path d="M29 18h34l17 17v29M32 26h21l18 18v14M88 62V26l12-12M98 55V37l14-14" />
          <path d="M109 59V42l13-13h13M119 62V47l9-9h16M129 65l21-21h15" />
          <circle cx="100" cy="14" r="3" fill="currentColor" />
          <circle cx="32" cy="26" r="2" fill="currentColor" />
          <path d="M77 68h47" strokeWidth="8" strokeDasharray="2 5" />
        </g>
      ))}
      <rect x="72" y="72" width="56" height="56" rx="7" fill="#061629" strokeWidth="2" />
      {level === 3 ? (
        <path d="m82 90 18 10 18-10-18-10-18 10zm0 9 18 10 18-10m-36 9 18 10 18-10" strokeWidth="3" strokeLinejoin="round" />
      ) : (
        <path d="M82 85h36m-36 10h36m-36 10h36m-36 10h36" strokeWidth="6" strokeDasharray="6 4" />
      )}
    </svg>
  );
});

export function Layers() {
  const [spacing, setSpacing] = useState(72);
  const [angle, setAngle] = useState(0);
  const drag = useRef(null);

  function rotate(event) {
    if (drag.current?.pointer === event.pointerId) {
      setAngle(drag.current.start + (event.clientX - drag.current.x) * 0.75);
    }
  }

  return (
    <div className="board-preview">
      <div
        role="group"
        aria-label="Processor board. Drag or use the left and right arrow keys to rotate."
        tabIndex={0}
        className="board-orbit"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { pointer: event.pointerId, x: event.clientX, start: angle };
        }}
        onPointerMove={rotate}
        onLostPointerCapture={() => { drag.current = null; }}
        onKeyDown={(event) => {
          if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
          event.preventDefault();
          setAngle((a) => a + (event.key === 'ArrowLeft' ? -15 : 15));
        }}
      >
        <span className="board-hint"><MoveHorizontal size={17} aria-hidden="true" /> Drag to rotate</span>
        <div className="board-tilt" aria-hidden="true">
          <div className="board-axis" style={{ transform: 'rotateZ(' + (angle + 37) + 'deg)' }}>
            {[0, 1, 2, 3].map((level) => (
              <div
                key={level}
                className="board-level"
                style={{ '--offset': (level - 1.5) * (0.07 + spacing * 0.0027) }}
              >
                <div className="board-face" style={{ '--level': level }}>
                  <Circuit level={level} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <label className="board-spacing">
        <LayerIcon size={17} aria-hidden="true" /> Layer spacing
        <input
          type="range"
          min="0"
          max="100"
          value={spacing}
          onChange={(e) => setSpacing(Number(e.target.value))}
        />
        <span>{spacing}%</span>
      </label>
    </div>
  );
}
