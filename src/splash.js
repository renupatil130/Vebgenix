// The intro lasts 2.5 seconds including the 350 ms crossfade.
// Use the CSS clock so time spent downloading the app counts toward the intro.
const fadeAt = 2150;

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

  function skip() {
    if (root) root.dataset.skipIntro = '';
    dismiss();
  }

  function reveal() {
    events.abort();
    splash.classList.add('is-leaving');
    splash.dispatchEvent(new Event('reveal'));
    // A hidden tab or an interrupted transition may never emit transitionend.
    splash.addEventListener('transitionend', dismiss, { once: true });
    timer = window.setTimeout(dismiss, 400);
  }

  if (location.hash || reduced.matches || elapsed >= 8000) {
    skip();
    return;
  }
  if (!home) {
    if (getComputedStyle(splash).visibility === 'hidden') dismiss();
    else reveal();
    return;
  }

  // Never scroll a hidden page or make people wait for the brand animation.
  for (const event of ['focusin', 'keydown', 'wheel', 'touchmove', 'hashchange', 'pagehide']) {
    window.addEventListener(event, skip, options);
  }
  splash.addEventListener('click', skip, options);
  reduced.addEventListener('change', skip, options);
  timer = window.setTimeout(reveal, Math.max(0, fadeAt - elapsed));

  // React Strict Mode replays the layout effect before first paint.
  return () => {
    clearTimeout(timer);
    events.abort();
  };
}
