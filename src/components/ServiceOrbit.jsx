import { useState } from 'react';
import { Box, Globe, Smartphone } from 'lucide-react';
import { serviceIcons } from '../services';

// Percent positions keep icons and connector endpoints aligned on small screens.
const nodes = [
  ['Websites', 33, 8, 'web', Globe],
  ['Branding', 67, 11, 'branding', serviceIcons.branding],
  ['Apps', 88, 30, 'web', Smartphone],
  ['SEO', 90, 62, 'seo', serviceIcons.seo],
  ['PR', 72, 85, 'pr', serviceIcons.pr],
  ['Events', 39, 89, 'print', serviceIcons.print],
  ['3D', 12, 73, 'motion-3d', Box],
  ['Video', 9, 40, 'motion-3d', serviceIcons['motion-3d']],
];
const hubs = [
  [52, 24],
  [30, 64],
  [73, 67],
];

export default function ServiceOrbit({ onExplore }) {
  const [highlight, setHighlight] = useState(null);
  return (
    <div className="service-orbit" role="group" aria-label="Explore our services">
      <svg className="connectors" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="42" strokeDasharray=".15 1.1" />
        <circle cx="50" cy="50" r="32" strokeDasharray=".15 1.1" />
        <circle cx="50" cy="50" r="26" />
        <path d="M50 4v92M4 50h92" strokeDasharray=".8 1.6" />
        <path d="M52 24 30 64 73 67Z" strokeDasharray=".6 .8" />
        {nodes.map(([title, x, y], i) => {
          const hub = (i + 1) % 3;
          const [a, b] = hubs[hub];
          const curve =
            'M' +
            x +
            ' ' +
            y +
            ' Q' +
            (x + a) / 2 +
            ' ' +
            ((y + b) / 2 + (i % 2 ? 8 : -10)) +
            ' ' +
            a +
            ' ' +
            b;
          return (
            <g key={title} className={'wire hue-' + hub + (highlight === i ? ' traced' : '')}>
              <path d={curve} />
              <circle
                r=".42"
                style={{ offsetPath: 'path("' + curve + '")', animationDelay: -i * 0.51 + 's' }}
              />
            </g>
          );
        })}
        {hubs.map(([x, y], i) => (
          <g key={i} className={'hue-' + i}>
            <circle cx={x} cy={y} r="1.7" stroke="currentColor" />
            <circle cx={x} cy={y} r=".86" fill="currentColor" stroke="none" />
          </g>
        ))}
      </svg>
      {nodes.map(([name, x, y, id, Icon], i) => (
        <a
          className="orbit-node"
          key={name}
          href={'#service-' + id}
          aria-label={name}
          title={name}
          style={{ left: x + '%', top: y + '%', '--i': i }}
          onPointerEnter={() => setHighlight(i)}
          onPointerLeave={() => setHighlight(null)}
          onFocus={() => setHighlight(i)}
          onBlur={() => setHighlight(null)}
          onClick={(event) => onExplore(event, id)}
        >
          <Icon strokeWidth={1.65} aria-hidden="true" />
          <span>{name}</span>
        </a>
      ))}
    </div>
  );
}
