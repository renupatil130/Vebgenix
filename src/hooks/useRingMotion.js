import { useEffect, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

let webglSupported;
function supportsWebGL() {
  if (webglSupported === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2');
    webglSupported = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return webglSupported;
}

export default function useRingMotion(root, paused) {
  const [hidden, setHidden] = useState(document.hidden);
  const [canRender, setCanRender] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const visible = useInView(root);
  // Prepare the canvas just before it enters the viewport, then keep it idle offscreen.
  const near = useInView(root, { margin: '240px 0px', once: true });
  const reduced = useReducedMotion();
  const active = visible && !paused && !reduced && !hidden;

  useEffect(() => {
    if (!near) return;
    const frame = requestAnimationFrame(() => setCanRender(supportsWebGL()));
    return () => cancelAnimationFrame(frame);
  }, [near]);

  useEffect(() => {
    const handleVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  return {
    active,
    reduced,
    canRender,
    ready: canRender && hasFrame,
    onReady: () => setHasFrame(true),
    onFailure: () => setCanRender(false),
  };
}
