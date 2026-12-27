import { mountPointerTrail } from './components/pointerTrail';
import { restoreTheme } from './theme';
import { finishSplash } from './splash';
import { initAnalytics } from './analytics';

restoreTheme();
finishSplash();
initAnalytics();
mountPointerTrail();
