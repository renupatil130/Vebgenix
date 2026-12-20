import './analytics.css';

// The web stream ID is public. Never install the live tag in a preview or the ERP.
const measurementId = 'G-XJ55RDJYWL';
const liveSite = import.meta.env.MODE === 'production' && location.origin === 'https://www.vebgenix.com';
const preferenceKey = 'vebgenix-analytics-v1';
const lifetime = 180 * 24 * 60 * 60;
const optOut = 'ga-disable-' + measurementId;
const advertising = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};

let enabled = false;
let installed = false;
let temporaryChoice;

function readChoice() {
  if (temporaryChoice) return temporaryChoice;
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey));
    if (saved?.until > Date.now() && ['allow', 'decline'].includes(saved.choice)) {
      return saved.choice;
    }
    if (saved) localStorage.removeItem(preferenceKey);
  } catch {
    // A corrupt or blocked preference never implies consent.
  }
  return null;
}

function remember(choice) {
  const until = Date.now() + lifetime * 1000;
  try {
    localStorage.setItem(preferenceKey, JSON.stringify({ choice, until }));
    temporaryChoice = null;
  } catch {
    temporaryChoice = choice;
  }
}

// gtag.js expects Arguments objects in the queue, including while loading.
function gtag() {
  window.dataLayer.push(arguments);
}

function startTag() {
  installed = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = gtag;
  gtag('consent', 'default', { ...advertising, analytics_storage: 'denied' });
  gtag('consent', 'update', { analytics_storage: 'granted' });
  const canonical = document.querySelector('link[rel="canonical"]').href;
  const referrer = document.referrer ? new URL(document.referrer).origin + '/' : '';
  // Apply privacy and cookie settings before the tag can send its first automatic page view.
  gtag('set', {
    page_location: canonical,
    page_referrer: referrer,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: location.hostname,
    cookie_flags: 'SameSite=Lax;Secure',
    cookie_expires: lifetime,
    cookie_update: false,
  });

  gtag('js', new Date());
  gtag('config', measurementId);
  const tag = document.createElement('script');
  tag.async = true;
  tag.referrerPolicy = 'no-referrer';
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(tag);

  const slug = new URL(canonical).pathname.match(/^\/services\/([a-z0-9-]+)\/$/)?.[1];
  if (slug) track('view_service', { service: slug });
}

function applyChoice(choice) {
  const allow = choice === 'allow';
  window[optOut] = !allow;
  if (!allow) {
    if (!enabled && choice !== 'decline') return;
    if (enabled) gtag('consent', 'update', { analytics_storage: 'denied' });
    enabled = false;
    // Only clear cookies belonging to this stream on www.
    for (const name of ['_ga', '_ga_' + measurementId.slice(2)]) {
      try {
        if (document.cookie.split('; ').some(cookie => cookie.startsWith(name + '='))) {
          document.cookie = name + '=; Path=/; Domain=' + location.hostname + '; Max-Age=0; Secure; SameSite=Lax';
        }
      } catch {
        // The browser may block access to cookies entirely.
      }
    }
  } else if (!enabled) {
    enabled = true;
    if (installed) gtag('consent', 'update', { analytics_storage: 'granted' });
    else startTag();
  }
}

// Only fixed event names and public service identifiers belong here.
export function track(name, fields = {}) {
  if (!enabled) return;
  try {
    gtag('event', name, fields);
  } catch {
    // A blocked tracker must never turn a successful enquiry into an error.
  }
}

function trackLink(event) {
  if (!enabled || event.defaultPrevented) return;
  const link = event.target.closest('a[href]');
  if (!link) return;
  if (link.protocol === 'tel:') track('phone_click');
  else if (link.protocol === 'mailto:') track('email_click');
  else if (link.hostname === 'wa.me') track('whatsapp_click');
  else if (link.hostname === 'app.vebgenix.com') track('erp_portal_click');
}

export function initAnalytics() {
  if (!liveSite) return;
  const panel = document.getElementById('cookie-choice');
  const status = panel.querySelector('[data-choice-status]');
  const initialHeading = status.textContent;
  const decline = panel.querySelector('[data-choice="decline"]');
  let opener;

  function show(choice) {
    panel.toggleAttribute('data-saved', Boolean(choice));
    status.textContent = choice ? 'Analytics is ' + (choice === 'allow' ? 'on' : 'off') : initialHeading;
    panel.hidden = false;
  }

  function close() {
    panel.hidden = true;
    opener?.focus({ preventScroll: true });
    opener = null;
  }

  function restore() {
    const choice = readChoice();
    applyChoice(choice);
    if (choice) close();
    else show(null);
  }

  panel.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.choice) {
      remember(button.dataset.choice);
      applyChoice(button.dataset.choice);
    }
    close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) close();
  });
  document.addEventListener('click', event => {
    const settings = event.target.closest('[data-cookie-settings]');
    if (settings) {
      opener = settings;
      show(readChoice());
      decline.focus({ preventScroll: true });
    } else trackLink(event);
  });
  window.addEventListener('storage', event => {
    if (event.key === preferenceKey || event.key === null) {
      temporaryChoice = null;
      restore();
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) restore();
  });
  document.documentElement.dataset.cookieControls = '';
  restore();
}
