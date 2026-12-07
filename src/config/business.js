// ─────────────────────────────────────────────────────────────
//  BUSINESS DETAILS — edit this one file to update the whole site.
//  Leave a value as an empty string "" to hide it everywhere.
// ─────────────────────────────────────────────────────────────

export const business = {
  name: 'Rush Flower Creations',
  tagline: 'Floral decorations & event styling',

  // WhatsApp number in international format: country code + number, digits only.
  // Taken from the business quotation template (071 419 6645). Change if needed.
  whatsapp: '94714196645',
  phoneDisplay: '071 419 6645',

  email: '', // TODO: add when available

  // Social links — leave '' to hide one
  facebook: 'https://www.facebook.com/rushflowercreations',
  instagram: 'https://www.instagram.com/_r_f_creations_',
  tiktok: 'https://www.tiktok.com/@r_f_creations',

  // Shown publicly. Full street address is intentionally not shown — add it here if you want it public.
  location: 'Moratuwa, Sri Lanka',
}

export function whatsappLink(message = '') {
  const base = `https://wa.me/${business.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
