// Generates services/<slug>/index.html from scripts/service-pages.data.mjs.
// Usage: npm run pages   (the HTML is committed; Vite bundles it on build)
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, site } from './service-pages.data.mjs';
import { policies } from '../src/policies.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));

function jsonLd(page) {
  const url = `${site.origin}/services/${page.slug}/`;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.name,
        serviceType: page.name,
        description: page.description,
        url,
        provider: { '@id': `${site.origin}/#business` },
        areaServed: { '@type': 'State', name: 'Karnataka' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: page.name,
          itemListElement: page.get.map(([name, description]) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, description },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.origin}/#services` },
          { '@type': 'ListItem', position: 3, name: page.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faq.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  }, null, 2);
}

function render(page) {
  const url = `${site.origin}/services/${page.slug}/`;
  const footerServices = pages.map((p) => `          <a href="/services/${p.slug}/">${esc(p.name)}</a>`).join('\n');
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#08111f" />
    <link rel="canonical" href="${url}" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta property="og:site_name" content="Vebgenix" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:image" content="${site.origin}/og-image.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.title)}" />
    <meta name="twitter:description" content="${esc(page.description)}" />
    <meta name="twitter:image" content="${site.origin}/og-image.jpg" />
    <link rel="stylesheet" href="/src/pages/service-page.css" />
    <script type="application/ld+json">
${jsonLd(page)}
    </script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="sp-header">
      <div class="sp-header-inner">
        <a class="sp-logo" href="/">
          <img src="/logo-96.png" alt="" width="36" height="36" />
          Vebgenix
        </a>
        <nav class="sp-nav" aria-label="Main">
          <a href="/#services">Services</a>
          <a href="/#work">Work</a>
          <a href="/#about">About</a>
          <a href="/#faq">FAQ</a>
        </nav>
        <a class="sp-cta" href="/#contact">Let’s talk</a>
      </div>
    </header>

    <main id="main">
      <nav class="sp-crumbs" aria-label="Breadcrumb">
        <ol>
          <li><a href="/">Home</a></li>
          <li><a href="/#services">Services</a></li>
          <li aria-current="page">${esc(page.short)}</li>
        </ol>
      </nav>

      <section class="sp-hero">
        <p class="sp-eyebrow">Serving businesses across Karnataka</p>
        <h1>${esc(page.h1[0])} <em>${esc(page.h1[1])}</em></h1>
        <p class="sp-lead">${esc(page.lead)}</p>
        <div class="sp-actions">
          <a class="sp-cta" href="/#contact">Start a project</a>
          <a class="sp-cta sp-cta-line" href="${site.whatsapp}" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
      </section>

      <section class="sp-section" aria-labelledby="get">
        <p class="sp-label">What you get</p>
        <h2 id="get">What’s included in ${esc(page.name)}</h2>
        <div class="sp-grid">
${page.get.map(([h, p]) => `          <div>\n            <h3>${esc(h)}</h3>\n            <p>${esc(p)}</p>\n          </div>`).join('\n')}
        </div>
      </section>

      <section class="sp-section" aria-labelledby="how">
        <p class="sp-label">How we work</p>
        <h2 id="how">From brief to hand-over</h2>
        <ol class="sp-steps">
${page.steps.map(([h, p]) => `          <li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('\n')}
        </ol>
      </section>

      <section class="sp-section" aria-labelledby="who">
        <p class="sp-label">Who it’s for</p>
        <h2 id="who">${esc(page.name)} for businesses in Karnataka</h2>
${page.who.map((p) => `        <p>${esc(p)}</p>`).join('\n')}
      </section>

      <section class="sp-section sp-faq" aria-labelledby="faq">
        <p class="sp-label">FAQ</p>
        <h2 id="faq">${esc(page.short)} questions</h2>
${page.faq.map(([q, a]) => `        <details>\n          <summary>${esc(q)}</summary>\n          <p>${esc(a)}</p>\n        </details>`).join('\n')}
      </section>

      <section class="sp-section" aria-labelledby="related">
        <p class="sp-label">Related services</p>
        <h2 id="related">Often combined with</h2>
        <div class="sp-related">
${page.related.map((s) => `          <a href="/services/${s}/">${esc(bySlug[s].name)}</a>`).join('\n')}
        </div>
      </section>

      <section class="sp-contact" aria-labelledby="contact">
        <p class="sp-label">Contact Vebgenix</p>
        <h2 id="contact">Tell us about your project.</h2>
        <p>Email <a href="mailto:${site.email}">${site.email}</a>, call <a href="${site.phoneHref}">${site.phone}</a> or <a href="${site.whatsapp}" rel="noopener noreferrer">message us on WhatsApp</a>. You can also send a brief through the <a href="/#contact">project enquiry form</a>.</p>
      </section>
    </main>

    <footer class="sp-footer">
      <div class="sp-footer-inner">
        <div>
          <a class="sp-logo" href="/">
            <img src="/logo-96.png" alt="" width="32" height="32" />
            Vebgenix
          </a>
          <p>Creative and digital agency based in Davangere, working with businesses across Karnataka.</p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
${footerServices}
        </nav>
        <address>
          <h2>Contact</h2>
          <a href="mailto:${site.email}">${site.email}</a>
          <a href="${site.phoneHref}">${site.phone}</a>
          <a href="${site.whatsapp}" rel="noopener noreferrer">WhatsApp</a>
        </address>
      </div>
      <nav class="sp-policies" aria-label="Legal and support">
${policies.map(({ href, title }) => `        <a href="${href}">${esc(title)}</a>`).join('\n')}
      </nav>
      <p class="sp-copy">© 2026 Vebgenix · Davangere, Karnataka</p>
    </footer>
    <script type="module" src="/src/servicePage.js"></script>
  </body>
</html>
`;
}

for (const page of pages) {
  const out = join(root, 'services', page.slug, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, render(page));
  console.log('wrote', out.replace(root + '/', ''));
}
