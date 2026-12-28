// Check the HTML sent to crawlers before React starts.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { directory, esc, home, paths, servicePath } from './seo.mjs';
import { pages, site } from './service-pages.data.mjs';

const dist = resolve(import.meta.dirname, '../dist');
const file = path => resolve(dist, '.' + path);
const read = path => readFileSync(file(path), 'utf8');
const urls = paths.map(path => site.origin + path);
const listed = [...read('/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.deepEqual(listed, urls, 'Run npm run pages to refresh sitemap.xml');
assert.equal(new Set(urls).size, urls.length, 'Duplicate public route');
const robots = read('/robots.txt');
assert.ok(robots.includes('Sitemap: ' + site.origin + '/sitemap.xml'));
assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/mi);

const documents = new Map(paths.map(path => [path, read(path + 'index.html')]));
const titles = new Set();
const descriptions = new Set();
let links = 0;

for (const [path, html] of documents) {
  const url = site.origin + path;
  const one = pattern => {
    const matches = [...html.matchAll(pattern)];
    assert.equal(matches.length, 1, `${path} expected exactly one ${pattern}`);
    return matches[0][1];
  };
  const title = one(/<title>([^<]+)<\/title>/g);
  const description = one(/<meta name="description" content="([^"]+)"/g);
  assert.ok(!titles.has(title), 'Duplicate title on ' + path);
  assert.ok(!descriptions.has(description), 'Duplicate description on ' + path);
  titles.add(title);
  descriptions.add(description);
  one(/<h1\b/g);
  one(/<aside id="cookie-choice" hidden/g);
  assert.match(html, /<footer\b[\s\S]*?data-cookie-settings[\s\S]*?<\/footer>|<div id="root">/);
  assert.doesNotMatch(html, /<(?:script|link)\b[^>]+https:\/\/www\.googletagmanager\.com/i);
  assert.doesNotMatch(html, /noindex|<!-- page-head -->|\/node_modules\//i);
  assert.equal(one(/<link rel="canonical" href="([^"]+)"/g), url);
  assert.equal(one(/<meta property="og:url" content="([^"]+)"/g), url);
  const shareTitle = path === '/' ? esc(home.shareTitle) : title;
  const shareDescription = path === '/' ? esc(home.shareDescription) : description;
  assert.equal(one(/<meta property="og:title" content="([^"]+)"/g), shareTitle);
  assert.equal(one(/<meta property="og:description" content="([^"]+)"/g), shareDescription);
  assert.equal(one(/<meta name="twitter:title" content="([^"]+)"/g), shareTitle);
  assert.equal(one(/<meta name="twitter:description" content="([^"]+)"/g), shareDescription);
  const image = new URL(one(/<meta property="og:image" content="([^"]+)"/g));
  assert.equal(one(/<meta property="og:image:secure_url" content="([^"]+)"/g), image.href);
  assert.equal(one(/<meta property="og:image:type" content="([^"]+)"/g), 'image/jpeg');
  assert.equal(one(/<meta name="twitter:image" content="([^"]+)"/g), image.href);
  assert.equal(image.origin, site.origin);
  assert.ok(existsSync(file(image.pathname)), 'Social image missing on ' + path);

  const graph = JSON.parse(one(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/g))['@graph'];
  const page = graph.find(node => node['@id'] === url + '#webpage');
  assert.equal(page?.url, url);
  assert.equal(esc(page.name), title);
  assert.equal(esc(page.description), description);
  assert.ok(graph.some(node => node['@type'] === 'Organization' && node['@id'] === page.about['@id']));
  const service = graph.find(node => node['@type'] === 'Service');
  if (path.startsWith(directory.href)) {
    assert.equal(page.breadcrumb.itemListElement.at(-1).item, url);
    if (path !== directory.href) assert.equal(service?.url, url);
  }

  const body = html.split('<body>')[1];
  if (path === '/' || path === directory.href) {
    for (const item of pages) assert.ok(body.includes(`href="${servicePath(item)}"`), item.slug);
  }
  if (path === '/') assert.match(html, /name="google-site-verification"/);
  for (const question of page.hasPart?.mainEntity ?? []) {
    const text = body.replace(/<[^>]+>/g, '');
    assert.ok(text.includes(esc(question.name)), question.name);
    assert.ok(text.includes(esc(question.acceptedAnswer.text)), question.name);
  }

  for (const [, value] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const target = new URL(value, url);
    if (target.origin !== site.origin) continue;
    links++;
    const document = documents.get(target.pathname);
    if (document) {
      if (target.hash) assert.ok(document.includes(`id="${target.hash.slice(1)}"`), path + ' → ' + value);
    } else {
      assert.ok(!target.pathname.endsWith('/') && existsSync(file(target.pathname)), path + ' → ' + value);
    }
  }
}
console.log(`SEO checks passed for ${paths.length} pages and ${links} internal link and asset references.`);
