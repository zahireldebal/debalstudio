import { BUSINESS, SITE_URL, WHATSAPP, hasInstagram } from '@/data/business';
import { HREFLANG, homePath, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { whatsappUrl } from './contact';

/** JSON-LD Organization + ProfessionalService para la página de inicio. */
export function organizationJsonLd(locale: Locale) {
  const d = getDictionary(locale);
  const url = `${SITE_URL}${homePath(locale)}`;
  const email = BUSINESS.email.startsWith('[') ? undefined : BUSINESS.email;
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    url,
    logo: `${SITE_URL}/logo/debalstudio-icon.png`,
    image: `${SITE_URL}/og/og-${locale}.png`,
    description: d.meta.serviceDescription,
    slogan: d.hero.title,
    email,
    inLanguage: HREFLANG[locale],
    availableLanguage: ['es', 'pt-BR', 'en'],
    areaServed: [
      { '@type': 'Country', name: 'Brazil' },
      { '@type': 'Country', name: 'Venezuela' },
    ],
    address: [
      { '@type': 'PostalAddress', addressLocality: 'Manaus', addressRegion: 'AM', addressCountry: 'BR' },
      { '@type': 'PostalAddress', addressCountry: 'VE' },
    ],
    founder: { '@type': 'Person', name: BUSINESS.owner },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        areaServed: 'BR',
        availableLanguage: ['pt-BR', 'es', 'en'],
        url: whatsappUrl(WHATSAPP.BR.number),
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        areaServed: 'VE',
        availableLanguage: ['es', 'en'],
        url: whatsappUrl(WHATSAPP.VE.number),
      },
    ],
    sameAs: hasInstagram() ? [BUSINESS.instagram] : undefined,
    knowsAbout: d.services.items.map((s) => s.title),
  };
}
