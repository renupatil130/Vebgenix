import { useRef, useState } from 'react';
import useRingMotion from '../hooks/useRingMotion';
import RingModel from './RingModel';
import HeroContent from './HeroContent';
import ServiceOrbit from './ServiceOrbit';
import './Hero.css';

export default function Hero({ paused, togglePause, onExplore }) {
  const root = useRef(null);
  const glow = useRef(null);
  const [aligned, setAligned] = useState(false);
  const { active, canRender, reduced, onFailure } = useRingMotion(root, paused);
  const interactive = canRender && active;

  function moveLight(e) {
    if (!active || e.pointerType !== 'mouse') return;
    const bounds = e.currentTarget.getBoundingClientRect();
    glow.current.style.transform = `translate3d(${e.clientX - bounds.left}px, ${e.clientY - bounds.top}px, 0)`;
    glow.current.dataset.visible = 'true';
  }

  function hideLight() {
    glow.current.dataset.visible = 'false';
  }

  return (
    <section
      ref={root}
      id="home"
      className="hero-container"
      aria-label="Vebgenix"
      data-animating={active}
      onPointerMove={moveLight}
      onPointerLeave={hideLight}
      onPointerCancel={hideLight}
    >
      <div ref={glow} className="hero-glow" aria-hidden="true" />
      <div className="hero-frame">
        <HeroContent />
        <div className="ring-stage">
          <RingModel
            active={active}
            canRender={canRender}
            aligned={aligned}
            onFailure={onFailure}
          />
          <ServiceOrbit onExplore={onExplore} />
        </div>
        <div className="hero-foot">
          <span className="orbit-hint">
            <span className="beacon" />
            {interactive ? 'Drag the rings to rotate' : 'Select an icon to explore a service'}
          </span>
          <div className="art-controls">
            {canRender && !reduced && (
              <button
                type="button"
                onClick={() => setAligned(!aligned)}
                disabled={paused}
                aria-label={aligned ? 'Release rings' : 'Align rings'}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5m-9 5v10" />
                </svg>
                {aligned ? 'Release' : 'Align'}
              </button>
            )}
            {!reduced && (
              <button
                type="button"
                onClick={togglePause}
                aria-label={paused ? 'Play animations' : 'Pause animations'}
              >
                <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d={paused ? 'M5 3v14l11-7z' : 'M5 4h3v12H5zm7 0h3v12h-3z'} />
                </svg>
                {paused ? 'Play' : 'Pause'}
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="hero-outline" aria-hidden="true">
        Vebgenix
      </div>
    </section>
  );
}
