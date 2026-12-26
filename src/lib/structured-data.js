import { PRODUCTS } from '@/components/landing/products'
import { PAGES, SITE_URL } from '@/lib/pages'

const ORGANIZATION = { '@id': `${SITE_URL}/#organization` }
const WEBSITE = { '@id': `${SITE_URL}/#website` }

// Facts search engines need that the product cards do not show as data. Every product needs an entry.
// Google rejects an app without both a category and an OS. Use 'Any' for hosted and web apps.
// `price` is the starting price in USD and is optional. Add it only when users can see or confirm it:
// PledgeProof: store listings. Just Apply: free to install. Zoomify: free plan. HealthBot: open sign-up, no payments.
// Tomato Playroom: free, confirmed by the owner in December 2026.
const APPS = {
  pledgeproof: { type: 'MobileApplication', category: 'LifestyleApplication', os: 'iOS, Android', price: 0 },
  'just-apply': { type: 'SoftwareApplication', category: 'BusinessApplication', os: 'macOS, Windows, Linux', price: 0 },
  zoomify: { type: 'SoftwareApplication', category: 'DeveloperApplication', os: 'Any', price: 0 },
  healthbot: { type: 'WebApplication', category: 'HealthApplication', os: 'Any', price: 0 },
  tomato: { type: 'WebApplication', category: 'EducationalApplication', os: 'Any', price: 0 },
}

const organization = {
  '@type': 'Organization',
  ...ORGANIZATION,
  name: 'Zynclo',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icons/icon-512.png`,
  description: 'Zynclo builds creative, one-of-a-kind apps that actually make a difference.',
  email: 'support@zynclo.com',
  sameAs: ['https://www.linkedin.com/company/zynclo', 'https://github.com/Zynclo-Softwares'],
}

const website = { '@type': 'WebSite', ...WEBSITE, name: 'Zynclo', url: `${SITE_URL}/`, inLanguage: 'en', publisher: ORGANIZATION }

function app(product) {
  const facts = APPS[product.id]
  if (!facts?.category || !facts.os) throw new Error(`Add "${product.id}" with a category and os to APPS in src/lib/structured-data.js`)

  const website = product.links.find((link) => link.label === 'Website')
  const others = product.links.filter((link) => link !== website).map((link) => link.href)
  return {
    '@type': facts.type,
    '@id': `${SITE_URL}/#${product.id}`,
    name: product.name,
    description: product.description,
    url: website?.href ?? `${SITE_URL}/#${product.id}`,
    ...(product.icon.webp && { image: `${SITE_URL}${product.icon.webp}-256.webp` }),
    ...(product.icon.src && { image: SITE_URL + product.icon.src }),
    applicationCategory: facts.category,
    operatingSystem: facts.os,
    ...(facts.price !== undefined && { offers: { '@type': 'Offer', price: facts.price, priceCurrency: 'USD' } }),
    featureList: product.features.filter((feature) => !feature.soon).map((feature) => feature.label),
    ...(others.length > 0 && { sameAs: others }),
    publisher: ORGANIZATION,
  }
}

const crumbName = (path) => (path === '/' ? 'Zynclo' : PAGES[path].title.split(' | ')[0])

/** The home page, then every real page above this one, then this one. */
function breadcrumb(path) {
  const trail = Object.keys(PAGES).filter((other) => other === '/' || other === path || path.startsWith(`${other}/`))
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${path}#breadcrumb`,
    itemListElement: trail
      .sort((a, b) => a.length - b.length)
      .map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: crumbName(item), item: SITE_URL + item })),
  }
}

/** schema.org description of a route, for the JSON-LD block in its head. */
export function structuredData(path) {
  const { title, description } = PAGES[path]
  const url = SITE_URL + path
  const page = { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'en', isPartOf: WEBSITE }

  const graph =
    path === '/'
      ? [{ ...page, about: ORGANIZATION, mainEntity: { '@id': `${url}#products` } }, {
          '@type': 'ItemList',
          '@id': `${url}#products`,
          name: 'Zynclo products',
          itemListElement: PRODUCTS.map((product, i) => ({ '@type': 'ListItem', position: i + 1, item: app(product) })),
        }]
      : [{ ...page, breadcrumb: { '@id': `${url}#breadcrumb` } }, breadcrumb(path)]

  return { '@context': 'https://schema.org', '@graph': [organization, website, ...graph] }
}
