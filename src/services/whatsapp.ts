export type WhatsAppDetails = {
  name: string
  phone: string
  /** PG name, plus the room when one is selected. */
  interestedIn: string
  /** Location of the PG, e.g. "Pune, Maharashtra". */
  propertyLocation?: string
  message: string
}

export function buildWhatsAppMessage({
  name,
  phone,
  interestedIn,
  propertyLocation,
  message,
}: WhatsAppDetails) {
  const opening = propertyLocation
    ? `I am interested in learning more about ${interestedIn} in ${propertyLocation}. Please share the availability and details.`
    : 'I would like to enquire about your accommodation. Please share further details.'

  return [
    'Hello,',
    '',
    opening,
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Interested in: ${interestedIn}`,
    `Message: ${message}`,
  ].join('\n')
}

export type QuickMessageKind = 'visit' | 'pricing' | 'availability'

/** Starter messages for the floating WhatsApp button, naming the PG being viewed. */
export function buildQuickMessage(kind: QuickMessageKind, pg: { name: string; location: string }) {
  const place = `${pg.name} in ${pg.location}`

  switch (kind) {
    case 'visit':
      return `Hi, I would like to visit ${place}. Please let me know a convenient time for a visit.`
    case 'pricing':
      return `Hi, I would like to know the pricing for rooms at ${place}. Please share the details.`
    case 'availability':
      return `Hi, I would like to check room availability at ${place}. Please let me know what is available.`
  }
}

/** Official click-to-chat format: https://wa.me/<countrycode+number>?text=<urlencoded>. */
export function buildWhatsAppUrl(number: string, text: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
