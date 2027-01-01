export function generateOrganizationSchema(domain: string, brand: string, telephone: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "TattooParlor"],
    "@id": `${domain}/#studio`,
    name: brand,
    telephone,
    url: domain,
    logo: `${domain}/logotip.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Aurora",
      addressRegion: "ON",
      addressCountry: "CA",
    },
  };
}

// A city enquiry page refers to the same studio, never a second business address.
export function generateLocalBusinessSchema(
  domain: string,
  brand: string,
  location: { name: string; lat: number; lng: number },
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${brand} enquiries from ${location.name}`,
    about: { "@id": `${domain}/#studio` },
  };
}

export function locationBreadcrumbs(domain: string, location: { name: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: domain },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${domain}/locations` },
      { "@type": "ListItem", position: 3, name: location.name, item: `${domain}/locations/${location.slug}` },
    ],
  };
}
