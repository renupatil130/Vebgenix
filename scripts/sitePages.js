import { resolve } from 'node:path';
import { policies } from '../src/policies.js';
import { site } from './service-pages.data.mjs';
import { supportChat } from '../src/whatsapp.js';

const brandHead = `
    <link rel="preload" as="image" href="/vebgenix-mark.png" />
    <link rel="stylesheet" href="/src/brand.css" />`;

const splash = (home) => `
    <div id="brand-splash"${home ? ' data-intro' : ''} role="status" aria-label="Loading page">
      <span class="splash-mark" aria-hidden="true">
        <img src="/vebgenix-mark.png" alt="" width="144" height="144" fetchpriority="high" />
      </span>
    </div>`;

function policyDocument(page, article) {
  const url = site.origin + page.href;
  const split = page.title.lastIndexOf(' ') + 1;
  const links = policies.map(item =>
    `<a href="${item.href}"${item === page ? ' aria-current="page"' : ''}>${item.title}</a>`
  ).join('\n');
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#08111f" />
    <title>${page.title} | Vebgenix</title>
    <meta name="description" content="${page.summary}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${page.title} | Vebgenix" />
    <meta property="og:description" content="${page.summary}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${site.origin}/og-image.jpg" />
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
      <a href="#top">Back to top ↑</a>
    </footer>
    <script type="module" src="/src/policy.js"></script>
  </body>
</html>`;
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
        const document = page ? policyDocument(page, html) : html;
        const home = resolve(context.filename) === resolve(root, 'index.html');
        return document.replace('</head>', brandHead + '\n  </head>').replace('<body>', '<body>' + splash(home));
      },
    },
  };
}
