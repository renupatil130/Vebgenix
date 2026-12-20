// Regenerate the service overview, detail pages and public sitemap together.
// Usage: npm run pages   (the HTML is committed; Vite bundles it on build)
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, site } from './service-pages.data.mjs';
import { esc, directory, paths, seoHead, servicePath } from './seo.mjs';
import { policies } from '../src/policies.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));

function serviceList() {
  return `      <section class="sp-section sp-directory" aria-labelledby="services">
        <p class="sp-label">Our services</p>
        <h2 id="services">What do you need to make?</h2>
        <ol>
${pages.map((page, i) => `          <li>
            <a href="${servicePath(page)}">
              <span class="sp-number" aria-hidden="true">0${i + 1}</span>
              <h3>${esc(page.name)}</h3>
              <span class="sp-includes">${page.get.map(([item]) => esc(item)).join(' · ')}</span>
              <span aria-hidden="true" class="sp-arrow">↗</span>
            </a>
          </li>`).join('\n')}
        </ol>
      </section>

      <section class="sp-section sp-examples" aria-labelledby="projects">
        <p class="sp-label">Planning a project</p>
        <h2 id="projects">How the services fit together</h2>
        <h3>Launching a product</h3>
        <p>Start with the packaging and product photographs. A <a href="/services/video-production-3d/">product film or 3D animation</a> can show the details customers ask about. Put it on a <a href="/services/website-app-development/">product page</a> with a clear way to order, then use search data to see which questions the page still needs to answer.</p>
        <h3>Replacing paperwork at a school</h3>
        <p>Choose one task, such as taking attendance or issuing fee receipts. Map who enters the information and who needs to see it. <a href="/#work">Watch the Educational ERP demo</a> to see how teachers, administrators and parents use the same records.</p>
        <h3>Preparing for an exhibition</h3>
        <p>Bring your floor plan, print deadline and the announcement you want visitors to remember. We can coordinate <a href="/services/print-event-branding/">booth graphics and signage</a> with a <a href="/services/pr-media-relations/">press kit</a> and a page where visitors can request a follow-up.</p>
      </section>`;
}

function serviceDetails(page) {
  return `      <section class="sp-section" aria-labelledby="get">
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
      </section>`;
}

function render(page) {
  const overview = page === directory;
  const footerServices = pages.map(p => `          <a href="${servicePath(p)}">${esc(p.name)}</a>`).join('\n');
  return `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${seoHead(page)}
    <link rel="stylesheet" href="/src/pages/service-page.css" />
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
          <a href="/services/">Services</a>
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
          ${overview ? '' : '<li><a href="/services/">Services</a></li>\n          '}<li aria-current="page">${esc(page.short)}</li>
        </ol>
      </nav>

      <section class="sp-hero${overview ? ' sp-overview' : ''}">
        <p class="sp-eyebrow">${overview ? 'Vebgenix services' : 'Serving businesses across Karnataka'}</p>
        <h1>${esc(page.h1[0])} <em>${esc(page.h1[1])}</em></h1>
        <p class="sp-lead">${esc(page.lead)}</p>
        <div class="sp-actions">
          <a class="sp-cta" href="/#contact">Start a project</a>
          <a class="sp-cta sp-cta-line" href="${site.whatsapp}" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
      </section>

${overview ? serviceList() : serviceDetails(page)}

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
        <button type="button" data-cookie-settings="" aria-controls="cookie-choice">Cookie settings</button>
      </nav>
      <p class="sp-copy">© 2026 Vebgenix · Davangere, Karnataka</p>
    </footer>
    <script type="module" src="/src/servicePage.js"></script>
  </body>
</html>
`;
}

for (const page of [directory, ...pages]) {
  const out = join(root, 'services', page.slug ?? '', 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, render(page));
}

// Omit optional lastmod rather than labelling every rebuild as a content revision.
const urls = paths.map(path => `  <url><loc>${esc(site.origin + path)}</loc></url>`);
writeFileSync(join(root, 'public', 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`);
console.log(`Generated ${pages.length + 1} service pages and ${urls.length} sitemap entries.`);
