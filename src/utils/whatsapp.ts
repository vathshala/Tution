import { siteConfig } from '../config/siteConfig';

/**
 * Builds a pre-filled WhatsApp enquiry URL using the configurable WhatsApp number.
 * Returns null if no valid number has been configured yet.
 */
export function buildWhatsAppUrl(customMessage?: string): string | null {
  const number = siteConfig.contact.whatsappNumber;
  if (!number || number.length < 8) {
    return null;
  }

  const defaultMessage =
    `Hello ${siteConfig.name}, I would like to enquire about admissions and available classes.`;
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${number}?text=${text}`;
}
