import { useEffect } from 'react'
import { site, company } from '../data/company.js'
import { faqs } from '../data/faq.js'

/**
 * Keeps document metadata in sync with the single source of truth
 * (src/data/company.js) and injects FAQPage structured data.
 * Static fallbacks for the critical tags — including the single
 * LocalBusiness + WebSite entities — live in index.html so no-JS
 * crawlers always see them. This component only adds the domain-
 * dependent tags (canonical, og:url, absolute og:image) once a
 * domain is confirmed, plus FAQPage (page-specific, JS-safe).
 *
 * Structured data contains ONLY verified facts: fields still "pending"
 * are omitted entirely. No address, phone, hours, ratings, or reviews
 * are ever fabricated. Do NOT re-inject LocalBusiness here — the static
 * block in index.html is the canonical instance (no duplicates).
 */

function buildFaqStructuredData() {
  if (!faqs.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

const setMeta = (selector, attr, key, content) => {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

const setCanonical = (href) => {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function Seo() {
  useEffect(() => {
    document.title = site.title

    setMeta('meta[name="robots"]', 'name', 'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    setMeta('meta[name="description"]', 'name', 'description', site.description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', site.title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', site.description)
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', company.name)
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN')
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', site.title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', site.description)
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')

    // Domain-dependent tags — only published once a real origin exists
    // (site.canonicalUrl ← VITE_SITE_URL env, or hardcoded later).
    if (site.canonicalUrl) {
      const url = site.canonicalUrl.replace(/\/+$/, '')
      const ogImage = `${url}/og-cover.png`
      setCanonical(url)
      setMeta('meta[property="og:url"]', 'property', 'og:url', url)
      setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage)
      setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt',
        'AtoZ Engraving Company — engraving services in Kolkata')
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage)
    }

    const faqData = buildFaqStructuredData()
    const faqScript = faqData
      ? Object.assign(document.createElement('script'), {
          type: 'application/ld+json',
          textContent: JSON.stringify(faqData),
        })
      : null
    if (faqScript) document.head.appendChild(faqScript)

    return () => {
      faqScript?.remove()
    }
  }, [])

  return null
}
