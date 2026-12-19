// Count from the first visible frame so a slow connection doesn't shorten the intro.
const standaloneVisit = !location.hash && location.pathname === '/';
const fadeStart = 2500 - 250;
const elapsed = document.getElementById('brand-splash')?.getAnimations?.()[0]?.currentTime ?? 0;
export const introDelay = standaloneVisit ? Math.max(0, fadeStart - elapsed) : 0;

export function finishSplash() {
  const splash = document.getElementById('brand-splash');
  if (!splash || splash.classList.contains('is-ready')) return;
  if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    splash.remove();
    return;
  }

  // Keyboard users can move to the document immediately, even during the intro.
  const dismiss = () => {
    splash.remove();
    document.removeEventListener('focusin', dismiss);
  };
  document.addEventListener('focusin', dismiss);
  document.documentElement.style.setProperty('--intro-delay', introDelay + 'ms');
  // The existing CSS animation keeps its original start time when its delay changes.
  splash.style.setProperty('--fade-start', (standaloneVisit ? fadeStart : 0) + 'ms');
  splash.classList.add('is-ready');
  window.setTimeout(dismiss, introDelay + 300);
}
