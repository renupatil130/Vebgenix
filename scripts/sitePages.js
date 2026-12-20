import { resolve } from 'node:path';
import { policies } from '../src/policies.js';
import { pages } from './service-pages.data.mjs';
import { esc, home, seoHead, servicePath } from './seo.mjs';
import { supportChat } from '../src/whatsapp.js';

const brandHead = `
    <link rel="preload" as="image" fetchpriority="high" href="/vebgenix-mark.png" />
    <link rel="preload" as="font" type="font/woff2" crossorigin href="/node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2" />
    <link rel="stylesheet" href="/src/brand.css" />`;

const splash = (home) => `
    <div id="brand-splash"${home ? ' data-intro' : ''} role="status" aria-label="Loading page">
      <span class="splash-mark" aria-hidden="true">
        <img src="/vebgenix-mark.png" alt="" width="144" height="144" fetchpriority="high" />
      </span>
    </div>`;

const consent = `
    <aside id="cookie-choice" hidden aria-labelledby="cookie-heading" aria-describedby="cookie-explanation">
      <strong id="cookie-heading" data-choice-status>We use cookies</strong>
      <p id="cookie-explanation">We use optional analytics cookies to <span class="cookie-detail">understand how visitors use our website and </span>improve your experience. <a href="/cookie-policy/">Cookie Policy</a></p>
      <div class="cookie-options">
        <button type="button" data-choice="decline">Decline</button>
        <button type="button" data-choice="allow">Allow cookies</button>
      </div>
      <button type="button" class="cookie-close" aria-label="Close without changing cookie settings">×</button>
    </aside>`;

function policyDocument(page, article) {
  const split = page.title.lastIndexOf(' ') + 1;
  const links = policies.map(item =>
    `<a href="${item.href}"${item === page ? ' aria-current="page"' : ''}>${item.title}</a>`
  ).join('\n');
  return `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    ${seoHead({ href: page.href, title: page.title + ' | Vebgenix', description: page.summary })}
    <link rel="stylesheet" href="/src/index.css" />
    <link rel="stylesheet" href="/src/policy.css" />
  </head>
  <body>
    <a class="skip-link" href="#document">Skip to document</a>
    <header class="policy-header" id="top">
      <div class="policy-frame">
        <a href="/#home" class="policy-brand" aria-label="Vebgenix home">
          <img src="/vebgenix-mark.png" alt="" width="44" height="44" />Vebgenix
        </a>
        <button hidden type="button" id="policy-theme" aria-label="Use light theme" aria-pressed="false">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
            <g><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
            <path d="M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z"/>
          </svg>
        </button>
        <a href="/#home" class="policy-back"><span aria-hidden="true">←</span> Home</a>
      </div>
    </header>
    <main class="policy-frame">
      <div class="policy-title">
        <span class="label-text">Legal &amp; support</span>
        <h1>${page.title.slice(0, split)}<em>${page.title.slice(split)}</em></h1>
        <p>${page.summary}</p>
        <small>Updated <time datetime="2026-12-20">20 December 2026</time></small>
      </div>
      <div class="policy-layout">
        <nav aria-label="Legal and support">${links}</nav>
        <article id="document" aria-label="${page.title}" tabindex="-1">
          ${article}
          <section id="contact">
            <h2>Contact Vebgenix</h2>
            <address>
              Davangere, Karnataka, India<br />
              <a href="mailto:contact@vebgenix.com">contact@vebgenix.com</a><br />
              <a href="tel:+918217315239">+91 821 731 5239</a><br />
              <a href="${supportChat}" target="_blank" rel="noopener noreferrer">24/7 WhatsApp support ↗</a>
            </address>
          </section>
        </article>
      </div>
    </main>
    <footer class="policy-frame policy-footer">
      <span>© ${new Date().getFullYear()} Vebgenix</span>
      <button type="button" data-cookie-settings="" aria-controls="cookie-choice">Cookie settings</button>
      <a href="#top">Back to top ↑</a>
    </footer>
    <script type="module" src="/src/policy.js"></script>
  </body>
</html>`;
}

// Keep the initial HTML useful for visitors and crawlers without JavaScript.
function homepage(html) {
  const services = pages.map(page =>
    `<h3><a href="${servicePath(page)}">${esc(page.name)}</a></h3><p>${esc(page.lead)}</p>`
  );
  const faq = home.faq.map(([question, answer]) => {
    const text = [answer].flat().map(part => typeof part === 'string'
      ? esc(part) : `<a href="${esc(part.href)}">${esc(part.text)}</a>`).join('');
    return `<details><summary>${esc(question)}</summary><p>${text}</p></details>`;
  });
  const links = policies.map(item => `<a href="${item.href}">${esc(item.title)}</a>`);
  return html.replace('<!-- page-head -->', seoHead(home))
    .replace('<!-- service-links -->', services.join('\n        '))
    .replace('<!-- faq-answers -->', faq.join('\n        '))
    .replace('<!-- policy-links -->', links.join(' · '));
}

// Render the documents as static HTML so they work without the React bundle or JavaScript.
export function sitePages(root) {
  const documents = new Map(policies.map(page => [resolve(root, '.' + page.href, 'index.html'), page]));
  return {
    name: 'vebgenix-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        const page = documents.get(resolve(context.filename));
        const isHome = resolve(context.filename) === resolve(root, 'index.html');
        const document = isHome ? homepage(html) : page ? policyDocument(page, html) : html;
        return document.replace('</head>', brandHead + '\n  </head>')
          .replace('<body>', '<body>' + splash(isHome))
          .replace('</body>', consent + '\n  </body>');
      },
    },
  };
}
