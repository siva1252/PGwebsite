/**
 * Single source of truth for Shree Lakshmi PG contact details.
 *
 * Phone, email, WhatsApp and the enquiry endpoint are deployment config, read
 * from `VITE_*` variables (see `.env.example`). Nothing here is invented: an
 * unset value stays `null`, and every component hides that channel instead of
 * showing a guess. Only the address below is confirmed by the client.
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

export type ContactLocation = {
  /** Short place name used as the display word, e.g. "Kharadi". */
  area: string
  city: string
  pin: string
  landmark: string
  /** One-line address, used in copy and footers. */
  full: string
  /** Query sent to Google Maps search. Names the landmark, not exact coordinates. */
  mapsQuery: string
  /**
   * A verified Google Maps embed URL (Share → Embed a map) for the exact
   * property. Leave `null` until the client confirms the pin.
   */
  mapEmbedUrl: string | null
}

export const contact = {
  businessName: 'Shree Lakshmi PG',
  /** Display format, e.g. "+91 98xxx xxxxx". */
  phone: env(import.meta.env.VITE_CONTACT_PHONE),
  email: env(import.meta.env.VITE_CONTACT_EMAIL),
  /** Digits only with country code, e.g. "9198xxxxxxxx", as wa.me requires. */
  whatsappNumber: whatsappDigits(env(import.meta.env.VITE_CONTACT_WHATSAPP)),
  /** Accepts enquiry JSON; defaults to this site's own mail endpoint (`server/enquiry.ts`). */
  enquiryEndpoint: env(import.meta.env.VITE_ENQUIRY_ENDPOINT) ?? '/api/enquiry',
  location: {
    area: 'Kharadi',
    city: 'Pune',
    pin: '411014',
    landmark: 'Near Ganga Constella Society',
    full: 'Near Ganga Constella Society, Kharadi, Pune – 411014',
    mapsQuery: 'Ganga Constella Society, Kharadi, Pune 411014',
    mapEmbedUrl: env(import.meta.env.VITE_MAP_EMBED_URL),
  } satisfies ContactLocation,
} as const

/** In development, unset channels render a visible "not configured" marker. */
export const showMissingContactConfig = import.meta.env.DEV

/** "Kharadi, Pune – 411014"; the no-break space and word joiner keep the PIN from wrapping alone. */
export const formatLocality = (location: Pick<ContactLocation, 'area' | 'city' | 'pin'>) =>
  `${location.area}, ${location.city}\u00a0–\u2060\u00a0${location.pin}`

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const mapsSearchUrl = (location: Pick<ContactLocation, 'mapsQuery'>) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapsQuery)}`

/**
 * The verified embed when configured; otherwise a keyless Google Maps embed of
 * the landmark search, which pins Ganga Constella Society, not the residence.
 */
export const mapsEmbedUrl = (location: Pick<ContactLocation, 'mapsQuery' | 'mapEmbedUrl'>) =>
  location.mapEmbedUrl ??
  `https://www.google.com/maps?q=${encodeURIComponent(location.mapsQuery)}&z=15&output=embed`

export const contactContent = {
  eyebrow: '07 / GET IN TOUCH',
  headingLines: ['Let’s find a place', 'that feels like yours.'] as const,
  description:
    'Looking for comfortable accommodation in Kharadi? We’d be happy to help you explore our residences and find a space that suits your needs.',
  closing: 'We look forward to welcoming you.',
  formEyebrow: 'SEND AN ENQUIRY',
  formHeadingLines: ['Tell us what', 'you’re looking for.'] as const,
  generalOption: 'General enquiry / Help me choose',
  submitLabel: 'SEND ENQUIRY',
  submittingLabel: 'SENDING',
  whatsappLabel: 'ENQUIRE VIA WHATSAPP',
} as const

export const whatsappQuickContent = {
  toggleLabel: 'Chat on WhatsApp',
  closeLabel: 'Close WhatsApp options',
  heading: 'Chat on WhatsApp',
  description: 'Pick a message to start the conversation.',
  options: [
    { kind: 'visit', label: 'Hi, I would like to visit' },
    { kind: 'pricing', label: 'I need pricing details' },
    { kind: 'availability', label: 'Check room availability' },
  ],
  note: 'Opens WhatsApp on your phone or computer.',
} as const

export const locationContent = {
  eyebrow: 'FIND US IN KHARADI',
  heading: 'A convenient address in Pune.',
  directionsLabel: 'Open in Google Maps',
  mapNote: 'Map shows Ganga Constella Society — the residence is nearby.',
} as const

export const footerContent = {
  exploreHeading: 'Explore',
  residencesHeading: 'Our Residences',
  allResidencesLabel: 'View all residences',
  contactHeading: 'Get in Touch',
  mapsLabel: 'Open in Google Maps',
  backToTop: 'Back to top',
} as const
