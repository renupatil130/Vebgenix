import { useRef } from 'react';
import { useReducedMotion, useScroll, motion } from 'framer-motion';
import TextDecode from './TextDecode';

const steps = [
  [
    'Understand',
    'We start with your audience, the problems they face and the tools you rely on today.',
  ],
  [
    'Define',
    'We agree on the work, the channels, the deadlines and what you want to measure.',
  ],
  ['Design', 'We share a first concept, prototype or campaign plan for your team to review.'],
  [
    'Produce',
    'We build the software, create the artwork or edit the film in stages, with reviews along the way.',
  ],
  [
    'Prepare',
    'We test pages on different screens, proof print files and check campaign links before you sign off.',
  ],
  [
    'Launch & handover',
    'We publish the work, hand over the agreed files and show your team how to track results.',
  ],
];

export default function Process() {
  const list = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 65%', 'end 65%'] });
  return (
    <section id="process" className="section-container process">
      <div className="process-title">
        <span className="label-text">How we work</span>
        <TextDecode text={'From idea\nto launch.'} />
        <p className="section-subheading">
          See what happens at each stage and where your feedback shapes the work.
        </p>
      </div>
      <div className="timeline" ref={list}>
        <motion.div
          className="step-progress"
          aria-hidden="true"
          style={{ scaleY: reduced ? 1 : scrollYProgress }}
        />
        <ol>
          {steps.map(([title, description], i) => (
            <li key={title} className="process-step reveal">
              <div className="step-no">0{i + 1}</div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
