/**
 * Datos del negocio. Todo lo que cambie (URL, email, números, redes) se edita acá.
 * Los números de WhatsApp van en formato internacional, solo dígitos (wa.me).
 */

/**
 * URL pública del sitio, sin barra final. Por defecto, la de Cloudflare Workers.
 * Al conectar el dominio no hace falta tocar código: cargar NEXT_PUBLIC_SITE_URL=https://debalstudio.com
 * en Cloudflare (Settings → Build → Variables and secrets) y volver a desplegar.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://debalstudio.zahireldebal.workers.dev').replace(/\/+$/, '');

export const BUSINESS = {
  name: 'Debal Studio',
  /** Responsable (estudio unipersonal). */
  owner: 'Zahir Alfonso Mora',
  legalName: 'Debal Studio — Zahir Alfonso Mora',
  /** Email de contacto y de privacidad. */
  email: 'infodebalstudio@gmail.com',
  /**
   * Instagram: dejar vacío mientras no exista la cuenta. Al completarlo (URL y usuario),
   * el link aparece solo en el footer y en el JSON-LD.
   */
  instagram: '',
  instagramHandle: '',
  foundingYear: 2026,
} as const;

export type CountryCode = 'VE' | 'BR';

/** Las dos líneas de WhatsApp (el número nunca se muestra en texto, solo detrás de los botones). */
export const WHATSAPP = {
  VE: { countryCode: 'VE', city: 'Venezuela', number: '584163921625' },
  BR: { countryCode: 'BR', city: 'Manaus', number: '5592984823591' },
} as const satisfies Record<CountryCode, { countryCode: CountryCode; city: string; number: string }>;

/** Versión vigente de la Política de Privacidad (se registra en cada envío de email). */
export const PRIVACY_POLICY = { version: '2.0', date: '2026-11-27' } as const;

/** Fecha de última actualización de los textos legales. */
export const LEGAL_UPDATED = '2026-11-27';

/** Indica si el email de contacto ya fue configurado. */
export const hasContactEmail = () => !BUSINESS.email.startsWith('[');

/** Indica si hay cuenta de Instagram cargada. */
export const hasInstagram = () => BUSINESS.instagram.length > 0;
