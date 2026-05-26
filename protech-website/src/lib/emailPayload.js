import { RECIPIENT_EMAIL } from './emailjs';

/** Map form data to Portfolio EmailJS template fields (template_of6jpq9). */
export function buildPortfolioPayload({ firstName, lastName, contact, message }) {
  const trimmed = (contact || '').trim();
  const isEmail = trimmed.includes('@');

  return {
    to_email: RECIPIENT_EMAIL,
    from_first_name: firstName,
    from_last_name: lastName,
    from_email: isEmail ? trimmed : '',
    phone_number: isEmail ? '' : trimmed,
    message,
  };
}
