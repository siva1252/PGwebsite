/**
 * Contact channels shared by every PG. Phone, email, WhatsApp and the enquiry
 * endpoint come from `VITE_*` variables (see `.env.example`). An unset value
 * stays `null` and the matching button is hidden — nothing is ever guessed.
 */

const env = (value: string | undefined) => {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

/** wa.me needs the country code; a bare 10-digit Indian mobile gets "91". */
const whatsappDigits = (value: string | null) => {
  const digits = value?.replace(/\D/g, '') ?? ''
  if (/^[6-9]\d{9}$/.test(digits)) return `91${digits}`
  return digits.length > 10 ? digits : null
}

export const contact = {
  /** Display format, e.g. "+91 98xxx xxxxx". */
  phone: env(import.meta.env.VITE_CONTACT_PHONE),
  email: env(import.meta.env.VITE_CONTACT_EMAIL),
  /** Digits only with country code, as wa.me requires. */
  whatsappNumber: whatsappDigits(env(import.meta.env.VITE_CONTACT_WHATSAPP)),
  /** Accepts enquiry JSON; defaults to this site's own mail endpoint (`server/enquiry.ts`). */
  enquiryEndpoint: env(import.meta.env.VITE_ENQUIRY_ENDPOINT) ?? '/api/enquiry',
} as const

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const mapsSearchUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

/** Keyless Google Maps embed of the search text. */
export const mapsEmbedUrl = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`

/** Official click-to-chat link: https://wa.me/<number>?text=<message>. */
export const whatsappUrl = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`
