import { SITE } from '../data/site';
import { faq } from '../data/content';
import { translate, LANGS, LOCALE_META, type Lang } from '../i18n';

interface Ctx { lang: Lang; site: URL; canonical: string; description: string }

/** Dados estruturados da página da CasaBelga (LodgingBusiness + FAQPage). */
export function houseJsonLd({ lang, site, canonical, ogUrl, description }: Ctx & { ogUrl: string }) {
  const meta = LOCALE_META[lang];
  const t = (s: string) => translate(lang, s);
  return {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'LodgingBusiness',
            '@id': `${new URL('/casabelga/', site).href}#casa`,
            name: SITE.name,
            description,
            url: canonical,
            image: [ogUrl],
            telephone: SITE.phoneE164,
            priceRange: '$$$',
            address: {
              '@type': 'PostalAddress',
              streetAddress: SITE.condominium,
              addressLocality: SITE.city,
              addressRegion: SITE.state,
              postalCode: SITE.postalCode,
              addressCountry: 'BR',
            },
            geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
            hasMap: SITE.googleMapsUrl,
            checkinTime: SITE.checkin,
            checkoutTime: SITE.checkout,
            petsAllowed: true,
            numberOfRooms: SITE.bedrooms,
            occupancy: { '@type': 'QuantitativeValue', maxValue: SITE.maxGuests },
            amenityFeature: [
              'Piscina com bar molhado', 'Hidromassagem aquecida', 'Área gourmet', 'Deck com redes', 'Ar-condicionado', 'Wi-fi', 'Garagem', 'Pet friendly',
            ].map((name) => ({ '@type': 'LocationFeatureSpecification', name: t(name), value: true })),
            containedInPlace: { '@type': 'Place', name: SITE.condominium },
            sameAs: [SITE.instagramUrl, SITE.airbnbUrl],
            inLanguage: meta.htmlLang,
          },
          {
            '@type': 'FAQPage',
            inLanguage: meta.htmlLang,
            mainEntity: faq.map(([q, a]) => ({
              '@type': 'Question',
              name: t(q),
              acceptedAnswer: { '@type': 'Answer', text: t(a) },
            })),
          },
        ],
      };
}

/** Dados estruturados da página inicial (escolha das casas). */
export function choiceJsonLd({ lang, site, canonical, description, houseUrl }: Ctx & { houseUrl: string }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site.href}#site`,
        url: site.href,
        name: 'Casas de temporada em Alagoas',
        inLanguage: LANGS.map((l) => LOCALE_META[l].htmlLang),
      },
      {
        '@type': 'CollectionPage',
        url: canonical,
        description,
        inLanguage: LOCALE_META[lang].htmlLang,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: [{ '@type': 'ListItem', position: 1, url: houseUrl, name: SITE.name }],
        },
      },
    ],
  };
}
