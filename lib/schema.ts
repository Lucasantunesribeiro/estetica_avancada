import { BUSINESS, SEO } from "./constants";

/**
 * Schema.org para HealthAndBeautyBusiness / DaySpa
 * Usado para SEO local e rich snippets
 */
export function getBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["HealthAndBeautyBusiness", "DaySpa"],
    "@id": `${SEO.siteUrl}/#business`,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: SEO.siteUrl,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS.address.street}, ${BUSINESS.address.number}`,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.zipCode,
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    openingHoursSpecification: BUSINESS.structuredHours.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hours.split(" ")[0],
      opens: hours.split(" ")[1].split("-")[0],
      closes: hours.split(" ")[1].split("-")[1],
    })),
    sameAs: [
      // Redes sociais
    ],
  };
}

/**
 * Schema.org para LocalBusiness (genérico)
 */
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SEO.siteUrl}/#localbusiness`,
    name: BUSINESS.name,
    image: `${SEO.siteUrl}/aesthetic/hero.jpg`,
    description: BUSINESS.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS.address.street}, ${BUSINESS.address.number}`,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.zipCode,
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    url: SEO.siteUrl,
    telephone: BUSINESS.phone,
    openingHoursSpecification: BUSINESS.structuredHours.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hours.split(" ")[0],
      opens: hours.split(" ")[1].split("-")[0],
      closes: hours.split(" ")[1].split("-")[1],
    })),
  };
}

/**
 * Schema.org para Website
 */
export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SEO.siteUrl}/#website`,
    url: SEO.siteUrl,
    name: BUSINESS.name,
    description: BUSINESS.description,
    publisher: {
      "@id": `${SEO.siteUrl}/#business`,
    },
  };
}

/**
 * Breadcrumb schema
 */
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
