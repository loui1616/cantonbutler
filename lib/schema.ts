import { areaServed, site } from "@/data/site";

export function breadcrumbJson(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function organizationJson() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "TravelAgency"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    description: site.entitySentence,
    email: site.email,
    telephone: site.whatsappE164 ? `+${site.whatsappE164}` : undefined,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: site.email,
      telephone: site.whatsappE164 ? `+${site.whatsappE164}` : undefined,
      availableLanguage: ["English"],
    },
    sameAs: [site.instagram, site.facebook, site.youtube, site.tiktok, site.xiaohongshu].filter(Boolean),
    areaServed: areaServed.map((name) => ({ "@type": "City", name })),
    priceRange: "$$$",
  };
}

export function serviceJson(opts: {
  name: string;
  description: string;
  path: string;
  lowPrice?: number;
  highPrice?: number;
  price?: number;
}) {
  const offer =
    opts.price !== undefined
      ? {
          "@type": "Offer",
          priceCurrency: "USD",
          price: opts.price,
          url: `${site.url}${opts.path}`,
        }
      : {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: opts.lowPrice,
          highPrice: opts.highPrice,
          url: `${site.url}${opts.path}`,
        };

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: `${site.url}${opts.path}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: areaServed.map((name) => ({ "@type": "City", name })),
    offers: offer,
  };
}
