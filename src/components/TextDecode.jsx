import { Fragment, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useInView } from 'framer-motion';

const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';

// Keep the final glyphs in normal flow. Random characters must never change line breaks.
export default function TextDecode({
  text,
  className = 'section-heading',
  as: Tag = 'h2',
  hero = false,
}) {
  const root = useRef(null);

  // Keep offscreen headings as plain words until their animation is close.
  const near = useInView(root, { margin: '220px 0px', once: true });
  const split = hero || near;

  useLayoutEffect(() => {
    if (!split) return;
    const el = root.current;
    const glyphs = Array.from(el.querySelectorAll('.decode-glyph'));
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      let tween;
      let lastTick;
      const clear = () => {
        el.classList.remove('decoding');
        glyphs.forEach((node) => node.removeAttribute('data-symbol'));
      };
      const play = () => {
        if (el.closest('[data-paused="true"]')) return;
        tween?.kill();
        const state = { value: 0 };
        lastTick = -1;
        el.classList.add('decoding');
        const draw = () => {
          const tick = Math.floor(state.value * 31);
          if (tick === lastTick) return;
          lastTick = tick;
          glyphs.forEach((node, i) => {
            const phase = state.value * (glyphs.length + 5) - i;
            if (phase >= 5) node.removeAttribute('data-symbol');
            else if (phase > -7 || hero) {
              node.dataset.symbol = symbols[Math.floor(Math.random() * symbols.length)];
            } else node.dataset.symbol = '';
          });
        };
        draw();
        tween = gsap.to(state, {
          value: 1,
          duration: hero ? 1.4 : 1.12,
          delay: hero ? 0.35 : 0,
          ease: 'none',
          onUpdate: draw,
          onComplete: clear,
        });
      };
      let observer;
      const intro = hero && document.querySelector('#brand-splash[data-intro]');
      if (intro) intro.addEventListener('reveal', play, { once: true });
      else if (hero || !('IntersectionObserver' in window)) play();
      else {
        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) play();
          },
          { rootMargin: '0px 0px -10% 0px' },
        );
        observer.observe(el);
      }
      return () => {
        observer?.disconnect();
        if (intro) intro.removeEventListener('reveal', play);
        tween?.kill();
        clear();
      };
    });
    return () => media.revert();
  }, [text, hero, split]);

  const label = text.replaceAll('\n', ' ');
  const heading = /^h[1-6]$/.test(Tag);
  return (
    <Tag ref={root} className={className + ' decode'} aria-label={heading ? label : undefined}>
      {!heading && <span className="decode-accessible">{label}</span>}
      {text.split('\n').map((line) => (
        <span className="decode-line" aria-hidden="true" key={line}>
          {line.split(' ').map((word, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              <span className="decode-word">
                {split ? [...word].map((char, j) => (
                  <span key={j} className="decode-glyph">
                    {char}
                  </span>
                )) : word}
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}
