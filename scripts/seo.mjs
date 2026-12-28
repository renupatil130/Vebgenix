import { pages, site } from './service-pages.data.mjs';
import { policies } from '../src/policies.js';
import { topics } from '../src/faq.js';

export const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export const home = {
  href: '/',
  shareTitle: 'Vebgenix | Web & Mobile App Development',
  shareDescription: 'We build websites, mobile apps and brand identities for businesses across Karnataka. Based in Davangere.',
  title: 'Vebgenix | Web, App & SEO Agency in Davangere, Karnataka',
  description: 'Vebgenix builds websites and mobile apps and helps Karnataka businesses reach customers through branding, SEO, video, events and PR. Based in Davangere.',
  faq: topics.flatMap(topic => topic.questions),
};

export const directory = {
  href: '/services/',
  short: 'Services',
  h1: ['Creative & digital services', 'in Karnataka.'],
  lead: 'Compare what our Davangere team can deliver, from a first logo to a complete product launch. Choose a service to see the process and what you’ll receive.',
  title: 'Creative & Digital Services in Karnataka | Vebgenix',
  description: 'Compare Vebgenix services for your project, from logo design and app development to product films, local SEO, exhibition graphics and press outreach.',
};

export const servicePath = page => `/services/${page.slug}/`;
export const paths = ['/', directory.href, ...pages.map(servicePath), ...policies.map(p => p.href)];

const base = site.origin + '/';
const shareImage = base + 'vebgenix-share-v2.jpg';
const agency = {
  '@type': 'Organization',
  '@id': base + '#business',
  name: 'Vebgenix',
  url: base,
  logo: base + 'logo-512.png',
  image: shareImage,
  email: site.email,
  telephone: site.phoneHref.slice(4),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Davangere',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  areaServed: { '@type': 'State', name: 'Karnataka' },
};
const website = {
  '@type': 'WebSite', '@id': base + '#website', name: agency.name,
  url: base, inLanguage: 'en-IN', publisher: { '@id': agency['@id'] },
};
const allServices = pages.map(page => {
  const url = site.origin + servicePath(page);
  return { '@type': 'Service', '@id': url + '#service', name: page.name, url };
});

function structuredData(page, url) {
  const business = { ...agency };
  const current = {
    '@type': page === directory ? 'CollectionPage' : 'WebPage',
    '@id': url + '#webpage', url, name: page.title, description: page.description,
    isPartOf: { '@id': website['@id'] }, inLanguage: website.inLanguage,
    about: { '@id': agency['@id'] },
  };
  const graph = [business, website, current];

  if (page === home) {
    business.description = home.description;
    business.contactPoint = {
      '@type': 'ContactPoint', contactType: 'customer support',
      telephone: agency.telephone, email: agency.email, availableLanguage: 'English',
    };
    business.hasOfferCatalog = {
      '@type': 'OfferCatalog', name: 'Vebgenix services', url: site.origin + directory.href,
      itemListElement: allServices.map(itemOffered => ({ '@type': 'Offer', itemOffered })),
    };
  }

  if (page === directory) {
    current.mainEntity = {
      '@type': 'ItemList',
      itemListElement: allServices.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
    };
  }
  if (page.slug) {
    current.mainEntity = { '@id': url + '#service' };
    graph.push({
      '@type': 'Service', '@id': url + '#service', url, name: page.name, serviceType: page.name,
      description: page.description, provider: { '@id': agency['@id'] }, areaServed: agency.areaServed,
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: page.name,
        itemListElement: page.get.map(([name, description]) => ({
          '@type': 'Offer', itemOffered: { '@type': 'Service', name, description },
        })),
      },
    });
  }
  if (page === directory || page.slug) {
    const crumbs = [['Home', base], ['Services', site.origin + directory.href]];
    if (page.slug) crumbs.push([page.name, url]);
    current.breadcrumb = {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    };
  }
  if (page.faq) {
    current.hasPart = {
      '@type': 'FAQPage', '@id': url + '#faq',
      mainEntity: page.faq.map(([name, answer]) => ({
        '@type': 'Question', name,
        acceptedAnswer: {
          '@type': 'Answer',
          text: Array.isArray(answer) ? answer.map(part => part.text ?? part).join('') : answer,
        },
      })),
    };
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

export function seoHead(page) {
  const url = site.origin + (page.href ?? servicePath(page));
  const title = esc(page.title);
  const description = esc(page.description);
  const shareTitle = esc(page.shareTitle ?? page.title);
  const shareDescription = esc(page.shareDescription ?? page.description);
  const alt = 'Vebgenix logo on navy with blue and orange rings';
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="theme-color" content="#08111f" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${url}" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
    <link rel="icon" type="image/png" sizes="96x96" href="/logo-96.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta property="og:site_name" content="Vebgenix" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:title" content="${shareTitle}" />
    <meta property="og:description" content="${shareDescription}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${shareImage}" />
    <meta property="og:image:secure_url" content="${shareImage}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${alt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${shareTitle}" />
    <meta name="twitter:description" content="${shareDescription}" />
    <meta name="twitter:image" content="${shareImage}" />
    <meta name="twitter:image:alt" content="${alt}" />
    <script type="application/ld+json">${structuredData(page, url)}</script>`;
}
