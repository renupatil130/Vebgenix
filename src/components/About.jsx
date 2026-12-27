import TextDecode from './TextDecode';
import { lazy, Suspense, useRef } from 'react';
import useRingMotion from '../hooks/useRingMotion';

const AboutRings = lazy(() => import('./AboutRings'));

function FigureEight({ paused }) {
  const root = useRef(null);
  const { active, canRender, ready, onReady } = useRingMotion(root, paused);
  return (
    <div className="about-eight" ref={root} aria-hidden="true">
      {!ready && <div className="about-eight-fallback"><i /><i /></div>}
      {canRender && (
        <Suspense fallback={null}>
          <AboutRings active={active} onReady={onReady} />
        </Suspense>
      )}
    </div>
  );
}

const principles = [
  [
    'Follow the customer',
    'We look at how people first hear about you, what they search for and what they need to see before they make an enquiry.',
  ],
  [
    'Test the idea',
    'Review a brand concept on real packaging, try the booking flow on your phone or see the storyboard before filming begins.',
  ],
  [
    'Coordinate the launch',
    'We bring the website, campaign visuals and press materials together so customers see the same message wherever they find you.',
  ],
];

export default function About({ paused }) {
  return (
    <section id="about" className="section-container about-section">
      <div className="about-intro">
        <span className="label-text">About Vebgenix</span>
        <TextDecode text={'One team for\nyour launch.'} />
        <FigureEight paused={paused} />
        <p className="section-subheading">
          Vebgenix is a creative and digital agency based in Davangere. We work with businesses across
          Karnataka, from Bengaluru and Mysuru to Hubballi, Mangaluru and Belagavi, on brand design,
          software, video, search marketing, print and media relations.
        </p>
      </div>
      <div className="principle-list">
        {principles.map(([title, copy], i) => (
          <article className="principle-row reveal" key={title} style={{ '--order': i }}>
            <span className="step-no">0{i + 1}</span>
            <svg className="principle-icon" viewBox="0 0 260 110" fill="none" aria-hidden="true">
              {i === 0 && (
                <>
                  <path
                    d="M10 70H58Q72 70 72 56V35Q72 24 86 24H164Q180 24 180 40V60Q180 76 196 76H248"
                    strokeDasharray="5 5"
                    className="kinetic"
                  />
                  <circle cx="72" cy="51" r="8" />
                  <circle cx="180" cy="51" r="8" />
                </>
              )}
              {i === 1 && (
                <>
                  <rect x="50" y="16" width="126" height="77" rx="6" />
                  <path d="M50 33H176m-110 17h64m-64 10h34" />
                  <rect
                    x="150"
                    y="40"
                    width="49"
                    height="62"
                    rx="5"
                    fill="var(--bg-2)"
                    className="kinetic"
                  />
                </>
              )}
              {i === 2 && (
                <>
                  {[0, 1, 2].map((j) => (
                    <ellipse
                      className="kinetic"
                      key={j}
                      cx={97 + j * 33}
                      cy="56"
                      rx="33"
                      ry="33"
                      style={{ animationDelay: -j * 0.4 + 's' }}
                    />
                  ))}
                </>
              )}
            </svg>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
