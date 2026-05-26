/**
 * Same EmailJS account as Portfolio (portfolio-aditya/ContactUs.tsx).
 * Recipient: set template "To email" to {{to_email}} in EmailJS dashboard,
 * or hardcode development@pro-techsolutions.co.in there.
 */
export const EMAILJS_CONFIG = {
  serviceId: 'service_0q06xmr',
  templateId: 'template_of6jpq9',
  publicKey: 'agfr9XFUGhyjUYlwj',
};

export const RECIPIENT_EMAIL = 'development@pro-techsolutions.co.in';

export function isEmailJsConfigured() {
  const { serviceId, templateId, publicKey } = EMAILJS_CONFIG;
  return Boolean(serviceId && templateId && publicKey);
}
