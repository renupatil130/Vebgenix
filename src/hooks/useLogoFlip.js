import { useEffect, useRef } from 'react';

export default function useLogoFlip(paused) {
  const link = useRef(null);

  useEffect(() => {
    const element = link.current;
    const mark = element.querySelector('img');
    if (paused || !mark?.animate) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animation;
    let previousY = window.scrollY;
    let origin = previousY;
    let lastScroll = -Infinity;
    let threshold = 32;

    function flip(direction) {
      if (reduced.matches || document.hidden || animation?.playState === 'running') return;
      // Complete the turn even if scrolling stops while the logo is edge-on.
      const frame = (degrees, scale) => ({
        transform: `perspective(180px) rotateY(${degrees * direction}deg) scale(${scale})`,
      });
      animation = mark.animate(
        [frame(0, 1), frame(180, 1.1), frame(360, 1)],
        { duration: 680, easing: 'cubic-bezier(0.42, 0, 0.22, 1)' },
      );
    }

    function onScroll() {
      const now = performance.now();
      const y = Math.max(0, window.scrollY);
      // Respond early to a new gesture, then space out flips during long scrolls.
      if (now - lastScroll > 240) {
        origin = previousY;
        threshold = 32;
      }
      previousY = y;
      lastScroll = now;
      const distance = y - origin;
      if (Math.abs(distance) < threshold) return;
      flip(Math.sign(distance));
      origin = y;
      threshold = Math.max(640, window.innerHeight);
    }

    function onHover(event) {
      if (event.pointerType === 'mouse') flip(1);
    }

    const cancel = () => animation?.cancel();
    window.addEventListener('scroll', onScroll, { passive: true });
    element.addEventListener('pointerenter', onHover);
    reduced.addEventListener('change', cancel);
    return () => {
      cancel();
      window.removeEventListener('scroll', onScroll);
      element.removeEventListener('pointerenter', onHover);
      reduced.removeEventListener('change', cancel);
    };
  }, [paused]);

  return link;
}
