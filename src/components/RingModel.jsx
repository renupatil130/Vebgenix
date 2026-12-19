import { Component, lazy, Suspense, useRef } from 'react';
import BrandLoader from './BrandLoader';

const HeroScene = lazy(() => import('./HeroScene'));

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Poster() {
  return (
    <div className="ring-poster" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

export default function RingModel({ active, canRender, onFailure, aligned = false, decorative = false }) {
  const input = useRef({ x: 0, y: 0, turn: 0, drag: null });
  const interactive = !decorative && canRender && active;

  function trackRings(e) {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cursor = input.current;
    cursor.x = (e.clientX - rect.left) / rect.width - 0.5;
    cursor.y = (e.clientY - rect.top) / rect.height - 0.5;
    if (cursor.drag !== null) {
      cursor.turn += (e.clientX - cursor.drag) * 0.013;
      cursor.drag = e.clientX;
    }
  }

  return (
    <div
      className="ring-media"
      onPointerMove={trackRings}
      aria-hidden={!interactive}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'group' : undefined}
      aria-label={
        interactive
          ? 'Metal rings. Drag or use the left and right arrow keys to rotate.'
          : undefined
      }
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          input.current.turn += e.key === 'ArrowRight' ? 0.38 : -0.38;
        }
      }}
      onPointerDown={(e) => {
        if (!interactive || !e.isPrimary || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        input.current.drag = e.clientX;
      }}
      onLostPointerCapture={() => {
        input.current.drag = null;
      }}
    >
      {canRender ? (
        <SceneBoundary fallback={<Poster />} onFailure={onFailure}>
          <Suspense fallback={decorative ? <Poster /> : (
            <div className="ring-loading" role="status" aria-label="Loading interactive rings">
              <BrandLoader />
            </div>
          )}>
            <HeroScene
              input={input}
              active={active}
              aligned={aligned}
              speed={decorative ? 0.48 : 1}
              fallback={<Poster />}
            />
          </Suspense>
        </SceneBoundary>
      ) : <Poster />}
    </div>
  );
}
