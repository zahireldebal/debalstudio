/**
 * Datos del negocio. Todo lo que cambie (URL, email, número, redes) se edita acá.
 * El número de WhatsApp va en formato internacional, solo dígitos (wa.me).
 */

/**
 * URL pública del sitio, sin barra final. En Cloudflare se define con NEXT_PUBLIC_SITE_URL
 * (Settings → Build → Variables and secrets); si no está, se usa el dominio propio.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://debalstudio.com').replace(/\/+$/, '');

export const BUSINESS = {
  name: 'Debal Studio',
  /** Responsable del estudio. */
  owner: 'Zahir Alfonso El Debal Mora',
  legalName: 'Debal Studio — Zahir Alfonso El Debal Mora',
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

/**
 * WhatsApp Business del estudio: un solo número para Brasil, Venezuela y el resto del mundo.
 * El número nunca se muestra en texto, solo detrás de los botones.
 */
export const WHATSAPP_NUMBER = '559286108337';

/** Países donde opera el estudio (banderas de la tarjeta de WhatsApp y JSON-LD). */
export const SERVICE_COUNTRIES = ['BR', 'VE'] as const;
export type CountryCode = (typeof SERVICE_COUNTRIES)[number];

/** Versión vigente de la Política de Privacidad (se registra en cada envío de email). */
export const PRIVACY_POLICY = { version: '2.1', date: '2026-11-29' } as const;

/** Fecha de última actualización de los textos legales. */
export const LEGAL_UPDATED = '2026-11-29';

/** Indica si el email de contacto ya fue configurado. */
export const hasContactEmail = () => !BUSINESS.email.startsWith('[');

/** Indica si hay cuenta de Instagram cargada. */
export const hasInstagram = () => BUSINESS.instagram.length > 0;
