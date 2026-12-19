import { useState } from 'react';
import { Box, ChartColumn, ShoppingBag } from 'lucide-react';
import TextDecode from './TextDecode';
import { Arrow } from './Arrow';
import Lamp from './Lamp';
import { Orders, Layers } from './MotionDemos';
import './Work.css';

const concepts = [
  {
    category: 'E-commerce',
    Icon: ShoppingBag,
    title: 'A light of your own.',
    description: 'Choose a finish and dim the light to see how it changes the room. Tap the lamp to turn it on or off.',
    Demo: Lamp,
  },
  {
    category: 'Operations',
    Icon: ChartColumn,
    title: 'A week at a glance.',
    description: 'Compare two weeks of sample orders. Select a day to see how many packages have shipped and how many still need packing.',
    Demo: Orders,
  },
  {
    category: 'Interactive 3D',
    Icon: Box,
    title: 'Inside the stack.',
    description: 'Drag to rotate the board. Slide the layers apart to see how the processor, circuits and base fit together.',
    Demo: Layers,
  },
];

export default function CaseStudies() {
  const [selected, setSelected] = useState(0);
  const [direction, setDirection] = useState(1);
  const { category, title, description, Demo } = concepts[selected];

  function change(index, step = Math.sign(index - selected)) {
    if (!step) return;
    setDirection(step);
    setSelected((index + concepts.length) % concepts.length);
  }

  return (
    <section id="concepts" className="section-container concept-section" aria-label="Design in motion">
      <div className="work-heading">
        <div>
          <span className="label-text">Studio concepts</span>
          <TextDecode text={'Design in\nmotion.'} />
        </div>
        <div className="work-switch" role="group" aria-label="Design concepts">
          {concepts.map(({ category, Icon }, i) => (
            <button
              key={category}
              type="button"
              aria-pressed={i === selected}
              aria-controls="concept-stage"
              onClick={() => change(i)}
            >
              <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="showcase reveal" data-backward={direction < 0}>
        <div id="concept-stage" className="concept-stage">
          <div key={category} className="concept-view">
            <Demo />
          </div>
        </div>
        <div className="work-caption">
          <div className="work-copy" aria-live="polite" aria-atomic="true">
            <div key={title}>
              <span className="work-label">
                Concept {String(selected + 1).padStart(2, '0')} / {String(concepts.length).padStart(2, '0')}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </div>
          <div className="work-arrows">
            <button type="button" onClick={() => change(selected - 1)} aria-label="Previous concept">
              <Arrow back />
            </button>
            <button type="button" onClick={() => change(selected + 1)} aria-label="Next concept">
              <Arrow />
            </button>
            <span className="concept-track" aria-hidden="true">
              <span style={{ width: 100 / concepts.length + '%', translate: selected * 100 + '% 0' }} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
