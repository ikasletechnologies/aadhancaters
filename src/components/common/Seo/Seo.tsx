import { useEffect } from 'react'

const seo = {
  home: {
    title: 'Aadhan Caterers | Authentic South Indian Catering in Coimbatore',
    description:
      'Premium South Indian catering in Coimbatore for weddings, corporate events, birthdays, housewarming ceremonies and special occasions.',
  },
  about: {
    title: 'About Aadhan Caterers | Tradition, Taste & Togetherness',
    description:
      'Discover Aadhan Caterers, our experienced team and our passion for creating memorable South Indian dining experiences in Coimbatore.',
  },
  services: {
    title: 'Catering Services in Coimbatore | Aadhan Caterers',
    description:
      'Explore wedding, corporate, birthday, housewarming, outdoor event and traditional feast catering services from Aadhan Caterers.',
  },
  menu: {
    title: 'South Indian Catering Menu | Aadhan Caterers Coimbatore',
    description:
      'Explore 90+ authentic South Indian dishes including breakfast, traditional meals, biryani, sweets, beverages and live counters.',
  },
  gallery: {
    title: 'Our Gallery | Aadhan Caterers Coimbatore',
    description:
      'A glimpse of our South Indian catering events, traditional banana leaf menus, buffet setups and happy celebrations.',
  },
  contact: {
    title: 'Contact Aadhan Caterers | Book Catering in Coimbatore',
    description:
      'Contact Aadhan Caterers for customized menus, event catering quotes and hassle-free bookings across Coimbatore and nearby locations.',
  },
  faq: {
    title: 'Catering FAQ | Aadhan Caterers Coimbatore',
    description:
      'Find answers about Aadhan Caterers menus, bookings, event locations, live counters and customized catering services.',
  },
  terms: {
    title: 'Terms & Conditions | Aadhan Caterers',
    description:
      'Read the terms and conditions that apply to bookings and catering services provided by Aadhan Caterers.',
  },
  privacy: {
    title: 'Privacy Policy | Aadhan Caterers',
    description:
      'Learn how Aadhan Caterers collects, uses and protects information submitted through our website and WhatsApp enquiries.',
  },
  '404': {
    title: '404 - Page Not Found | Aadhan Caterers',
    description:
      'The requested page could not be found. Return to Aadhan Caterers home or explore our authentic South Indian catering services in Coimbatore.',
  },
  '403': {
    title: '403 - Access Forbidden | Aadhan Caterers',
    description:
      'Access to this resource is forbidden. Return to Aadhan Caterers home or explore our catering services.',
  },
  '500': {
    title: '500 - Internal Server Error | Aadhan Caterers',
    description:
      'A server error occurred. Please try again later or contact Aadhan Caterers for immediate assistance.',
  },
  '503': {
    title: '503 - Service Unavailable | Aadhan Caterers',
    description:
      'Our service is temporarily unavailable for scheduled maintenance. Please check back shortly.',
  },
} as const

export type SeoPageKey = keyof typeof seo

const faqs = [
  {
    q: 'How early should I book Aadhan Caterers?',
    a: 'For weddings and large events, booking 4–8 weeks ahead is recommended. Smaller functions can often be arranged with shorter notice, subject to availability.',
  },
  {
    q: 'Do you provide customized menus?',
    a: 'Yes. We tailor the dishes, serving style and package to your occasion, guest count, preferences and budget.',
  },
  {
    q: 'Do you offer vegetarian and non-vegetarian food?',
    a: 'Yes. We offer dedicated vegetarian and non-vegetarian menus and follow careful preparation and service practices.',
  },
  {
    q: 'Which locations do you serve?',
    a: 'We cater across Coimbatore and nearby locations. Contact us with your venue details so we can confirm availability and logistics.',
  },
  {
    q: 'Can you handle live counters and traditional service?',
    a: 'Yes. Live counters, buffet service and traditional banana-leaf dining can be arranged based on your event requirements.',
  },
  {
    q: 'How do I request a quotation?',
    a: 'Use the enquiry form or WhatsApp us at +91 93446 67423 with your event date, location, guest count and preferred menu.',
  },
]

export function Seo({ page }: { page: SeoPageKey }) {
  useEffect(() => {
    const data = seo[page] || seo.home
    const isError = page === '404' || page === '403' || page === '500' || page === '503'

    const slug =
      page === 'home'
        ? '/'
        : page === 'privacy'
          ? '/privacy-policy'
          : `/${page}`

    const canonicalUrl = `https://aadhancaterers.com${slug}`

    // Title
    document.title = data.title

    // Meta Description
    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.name = 'description'
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute('content', data.description)

    // Meta Robots
    let metaRobots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (!metaRobots) {
      metaRobots = document.createElement('meta')
      metaRobots.name = 'robots'
      document.head.appendChild(metaRobots)
    }
    if (isError) {
      metaRobots.setAttribute('content', 'noindex, nofollow')
    } else {
      metaRobots.setAttribute('content', 'index, follow, max-image-preview:large')
    }

    // Canonical
    let linkCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!linkCanonical) {
      linkCanonical = document.createElement('link')
      linkCanonical.rel = 'canonical'
      document.head.appendChild(linkCanonical)
    }
    linkCanonical.setAttribute('href', canonicalUrl)

    // Open Graph Tags
    const setOgMeta = (prop: string, val: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[property="${prop}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('property', prop)
        document.head.appendChild(el)
      }
      el.setAttribute('content', val)
    }

    setOgMeta('og:title', data.title)
    setOgMeta('og:description', data.description)
    setOgMeta('og:url', canonicalUrl)
    setOgMeta('og:type', 'website')
    setOgMeta('og:site_name', 'Aadhan Caterers')
    setOgMeta('og:locale', 'en_IN')

    // Twitter Tags
    const setTwitterMeta = (name: string, val: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('name', name)
        document.head.appendChild(el)
      }
      el.setAttribute('content', val)
    }

    setTwitterMeta('twitter:card', 'summary_large_image')
    setTwitterMeta('twitter:title', data.title)
    setTwitterMeta('twitter:description', data.description)
    setTwitterMeta('twitter:url', canonicalUrl)

    // Structured Data JSON-LD
    let scriptJsonLd = document.querySelector<HTMLScriptElement>('#aadhan-dynamic-jsonld')
    if (!scriptJsonLd) {
      scriptJsonLd = document.createElement('script')
      scriptJsonLd.id = 'aadhan-dynamic-jsonld'
      scriptJsonLd.type = 'application/ld+json'
      document.head.appendChild(scriptJsonLd)
    }

    if (isError) {
      scriptJsonLd.textContent = ''
    } else {
      const schemas: object[] = [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://aadhancaterers.com/',
            },
            ...(page !== 'home'
              ? [
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name:
                      page === 'privacy'
                        ? 'Privacy Policy'
                        : page.charAt(0).toUpperCase() + page.slice(1),
                    item: canonicalUrl,
                  },
                ]
              : []),
          ],
        },
      ]

      if (page === 'faq') {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
            },
          })),
        })
      }

      scriptJsonLd.textContent = JSON.stringify(schemas)
    }
  }, [page])

  return null
}

export default Seo
