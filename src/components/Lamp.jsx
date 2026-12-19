import { memo, useState } from 'react';
import { Power, Sun } from 'lucide-react';
import './Lamp.css';

const finishes = {
  Tangerine: '#ff742a',
  Graphite: '#686d77',
  Sage: '#88b29b',
};

// Project the flutes around a domed shade. Equal angles give tighter pleats at the edges.
function point(angle, t) {
  const radius = 180 * Math.sin(t);
  const x = 210 + Math.sin(angle) * radius;
  const y = 28 + 175 * (1 - Math.cos(t)) - Math.cos(angle) * radius * 0.067;
  return x.toFixed(2) + ',' + y.toFixed(2);
}

const ribs = Array.from({ length: 60 }, (_, index) => {
  const angle = (index / 60 - 0.5) * Math.PI;
  const path = Array.from({ length: 21 }, (_, j) => point(angle, (j / 40) * Math.PI));
  return 'M' + path.join('L');
});

const Model = memo(function Model({ lit }) {
  return (
    <svg viewBox="0 0 420 460" fill="none" aria-hidden="true" className="halo-model">
      <defs>
        <linearGradient id="halo-metal">
          <stop stopColor="#351600" />
          <stop offset=".18" stopColor="#c28a48" />
          <stop offset=".31" stopColor="#fff6de" />
          <stop offset=".44" stopColor="#e8b16b" />
          <stop offset=".76" stopColor="#74421b" />
          <stop offset=".91" stopColor="#cc965d" />
          <stop offset="1" stopColor="#522d16" />
        </linearGradient>
        <linearGradient id="halo-body">
          <stop stopColor="#000" stopOpacity=".55" />
          <stop offset=".12" stopColor="#fff" stopOpacity=".17" />
          <stop offset=".23" stopColor="#fff" stopOpacity=".32" />
          <stop offset=".38" stopColor="#fff" stopOpacity="0" />
          <stop offset=".68" stopColor="#11090a" stopOpacity=".35" />
          <stop offset=".9" stopColor="#070408" stopOpacity=".76" />
          <stop offset="1" stopColor="#160802" stopOpacity=".5" />
        </linearGradient>
        <linearGradient id="halo-spill" x2="0" y2="1">
          <stop stopColor="#fffde1" />
          <stop offset=".24" stopColor="#ffca72" stopOpacity=".65" />
          <stop offset="1" stopColor="#ff9941" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="halo-glaze" cx=".32" cy=".13" r=".78">
          <stop stopColor="#ffeeda" stopOpacity=".66" />
          <stop offset=".19" stopColor="#fff4dc" stopOpacity=".24" />
          <stop offset=".44" stopColor="#fff4dc" stopOpacity="0" />
          <stop offset=".74" stopColor="#351008" stopOpacity=".19" />
          <stop offset="1" stopColor="#100307" stopOpacity=".77" />
        </radialGradient>
        <radialGradient id="halo-interior">
          <stop stopColor="#fffef0" />
          <stop offset=".59" stopColor="#fff7c5" />
          <stop offset=".87" stopColor="#ffbc52" />
          <stop offset="1" stopColor="#ba5e12" />
        </radialGradient>
        <path id="halo-shade" d="M30 203C30 -30 390 -30 390 203Q387 224 210 224T30 203Z" />
        <clipPath id="halo-mask"><use href="#halo-shade" /></clipPath>
        <radialGradient id="halo-reflection">
          <stop stopColor="#fff9ec" stopOpacity=".38" />
          <stop offset="1" stopColor="#fff9ec" stopOpacity="0" />
        </radialGradient>
        <path id="halo-pedestal" d="M178 248Q179 246 210 246T242 248L287 405Q290 418 210 418T133 405Z" />
      </defs>
      <path d="M260 405C360 419 357 381 450 416S543 402 590 403" stroke="#190f0b" strokeWidth="5" />
      <ellipse cx="210" cy="419" rx="87" ry="8" fill="#170901" opacity=".86" />
      <path d="M131 405v9c0 14 158 14 158 0v-9" fill="#201917" />
      <path d="M132 405v6c0 14 156 14 156 0v-6" fill="url(#halo-metal)" />
      <use href="#halo-pedestal" fill="currentColor" />
      <use href="#halo-pedestal" fill="url(#halo-body)" />
      <path d="M194 202h32v47h-32z" fill="url(#halo-metal)" />
      <path d="M178 246q32 4 64 0v6q-32 5-64 0Z" fill="url(#halo-metal)" />
      <use href="#halo-pedestal" fill="url(#halo-spill)" className="lamp-emission" />
      <g className="halo-cap">
        <use href="#halo-shade" fill="currentColor" />
        <use href="#halo-shade" fill="url(#halo-glaze)" />
        <g className="halo-flutes" clipPath="url(#halo-mask)">
          {ribs.map((path) => <path key={path} d={path} />)}
          <ellipse className="halo-reflection" cx="172" cy="107" rx="94" ry="135" fill="url(#halo-reflection)" />
        </g>
        <ellipse cx="210" cy="204" rx="180" ry="19" fill="#271915" />
        <ellipse cx="210" cy="204" rx="179" ry="17" fill="url(#halo-interior)" className="lamp-emission" />
        <ellipse cx="210" cy="204" rx="180" ry="18" stroke="currentColor" strokeWidth="3" />
        <ellipse cx="210" cy="204" rx="174" ry="17" fill="#ffbc55" className="lamp-emission halo-bloom" />
        <g className="halo-chain" key={String(lit)}>
          <path d="M313 218v90" stroke="#ffcd97" strokeWidth="2" strokeDasharray="2 1.5" />
          <rect x="308" y="306" width="10" height="20" rx="5" fill="url(#halo-metal)" />
        </g>
      </g>
    </svg>
  );
});

export default function Lamp() {
  const [finish, setFinish] = useState('Tangerine');
  const [brightness, setBrightness] = useState(85);
  const [lit, setLit] = useState(true);
  const light = lit ? brightness : 0;

  return (
    <div className="lamp-preview" style={{ '--emission': light / 100, '--finish': finishes[finish] }}>
      <div className="lamp-surface" aria-hidden="true" />
      <button
        className="halo-switch"
        type="button"
        aria-pressed={lit}
        aria-label="Lamp power"
        onPointerMove={(event) => {
          if (event.pointerType !== 'mouse') return;
          const rect = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          event.currentTarget.style.setProperty('--shine', (x - 0.5) * 225 + 'px');
        }}
        onPointerLeave={(event) => event.currentTarget.style.removeProperty('--shine')}
        onClick={() => setLit(!lit)}
      >
        <span className="lamp-light lamp-emission" />
        <Model lit={lit} />
        <span className="lamp-power"><Power size={17} aria-hidden="true" /></span>
      </button>
      <div className="lamp-description">
        <span className="lamp-brand">Forma</span>
        <strong>Halo 01</strong>
        <span className="lamp-finish" key={finish}>{finish}</span>
        <div className="finishes" role="group" aria-label="Lamp finish">
          {Object.entries(finishes).map(([key, color]) => (
            <button
              type="button"
              key={key}
              style={{ '--sample': color }}
              onClick={() => setFinish(key)}
              aria-pressed={finish === key}
              aria-label={key}
              title={key}
            />
          ))}
        </div>
      </div>
      <label className="lamp-dimmer">
        <Sun size={17} aria-hidden="true" />
        <input
          aria-label="Brightness"
          type="range"
          value={light}
          aria-valuetext={light + '%'}
          onChange={({ target }) => {
            const value = Number(target.value);
            if (value > 0) setBrightness(value);
            setLit(value > 0);
          }}
        />
        <span>{light}%</span>
      </label>
    </div>
  );
}
