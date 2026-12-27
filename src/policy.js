import { mountPointerTrail } from './components/pointerTrail';
import '@fontsource/ibm-plex-mono/latin-400.css';
import { applyTheme, restoreTheme } from './theme';
import { finishSplash } from './splash';
import { initAnalytics } from './analytics';

restoreTheme();
const button = document.getElementById('policy-theme');
const light = () => document.documentElement.dataset.theme === 'light';
button.setAttribute('aria-pressed', String(light()));
button.hidden = false;
button.addEventListener('click', () => {
  applyTheme(light() ? 'dark' : 'light');
  button.setAttribute('aria-pressed', String(light()));
});
finishSplash();
initAnalytics();
mountPointerTrail();
