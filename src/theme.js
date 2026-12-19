const themeKey = 'vebgenix-theme';

export function restoreTheme() {
  try {
    if (sessionStorage.getItem(themeKey) === 'light') {
      document.documentElement.dataset.theme = 'light';
    }
  } catch {
    // The default theme works without browser storage.
  }
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    if (theme === 'light') sessionStorage.setItem(themeKey, theme);
    else sessionStorage.removeItem(themeKey);
  } catch {
    // Browsers can block storage. The current page still changes theme.
  }
}
