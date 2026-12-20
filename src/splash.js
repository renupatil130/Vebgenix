// Count time spent downloading the app towards the 2.5 second intro.
const introDuration = 2500;
const crossfade = 700;

export function finishSplash() {
  const splash = document.getElementById('brand-splash');
  if (!splash || splash.classList.contains('is-leaving')) return;

  const home = splash.hasAttribute('data-intro');
  const root = document.getElementById('root');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const elapsed = splash.getAnimations?.()[0]?.currentTime ?? 0;
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  let timer;

  function dismiss() {
    clearTimeout(timer);
    events.abort();
    splash.remove();
  }

  function fadeOut(duration, animateHero = false) {
    events.abort();
    clearTimeout(timer);
    splash.style.setProperty('--splash-fade', duration + 'ms');
    splash.classList.add('is-leaving');
    if (animateHero) splash.dispatchEvent(new Event('reveal'));
    // Ignore the symbol's earlier transition so the backdrop fades all the way out.
    splash.addEventListener('transitionend', (event) => {
      if (event.target === splash && event.propertyName === 'opacity') dismiss();
    });
    // A hidden tab or an interrupted transition may never emit transitionend.
    timer = window.setTimeout(dismiss, duration + 180);
  }

  function skip(event) {
    if (root) root.dataset.skipIntro = '';
    if (event && ['click', 'wheel', 'touchmove'].includes(event.type) && !reduced.matches) {
      fadeOut(200);
    } else {
      dismiss();
    }
  }

  if (location.hash || reduced.matches || elapsed >= 8000) {
    skip();
    return;
  }
  if (!home) {
    if (getComputedStyle(splash).visibility === 'hidden') dismiss();
    else fadeOut(300);
    return;
  }

  // Never scroll a hidden page or make people wait for the brand animation.
  for (const event of ['focusin', 'keydown', 'wheel', 'touchmove', 'hashchange', 'pagehide']) {
    window.addEventListener(event, skip, options);
  }
  splash.addEventListener('click', skip, options);
  reduced.addEventListener('change', skip, options);
  timer = window.setTimeout(
    () => fadeOut(crossfade, true),
    Math.max(0, introDuration - crossfade - elapsed),
  );

  // React Strict Mode replays the layout effect before first paint.
  return () => {
    clearTimeout(timer);
    events.abort();
  };
}
