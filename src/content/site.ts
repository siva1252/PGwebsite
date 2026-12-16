import type { Pg } from '../data/pgs'

/**
 * Template copy for every PG page (`/pg/:slug`). Anything that differs
 * between PGs lives in `data/pgs.ts`; this file holds the shared wording.
 */

/**
 * In page order: the room prices come straight after the hero. Contact is not
 * here because the header's "Enquire now" button already leads to it.
 */
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Rooms', href: '#residences' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
] as const

export const enquireCta = { label: 'Enquire now', href: '#contact' } as const

/** "RAMANAREDDY PG" style lockup line for the header and footer wordmark. */
export const brandLine = (pg: Pg) => pg.name.toUpperCase()
export const brandTag = 'PG ACCOMMODATION'

export const roomsContent = {
  heading: 'Choose your room',
  intro: 'Monthly rent includes breakfast and dinner.',
  detailsLabel: 'See room details',
  moreLabel: 'Show more',
  fewerLabel: 'Show less',
  /** Fills the third place in the row when a PG has only two rooms. */
  visit: {
    heading: 'See the rooms before you decide',
    text: 'Come and look around the PG. We will show you the rooms, the kitchen and the common areas.',
    label: 'Schedule a visit',
  },
  photoNote: 'Sample photos. Pictures of the actual rooms are coming soon.',
}

export const aboutContent = {
  visitLabel: 'Schedule a visit',
  photoNote: 'Sample photos. Pictures of the actual building are coming soon.',
}

export const facilitiesContent = {
  heading: 'Food and facilities',
  mealsHeading: 'Meal timings',
  othersHeading: 'Also at the PG',
  goodToKnowHeading: 'Good to know',
  photoNote: 'Sample photos. Pictures of the actual facilities are coming soon.',
}

export const contactContent = {
  heading: 'Contact us',
  description: (pg: Pg) =>
    `Ask about a room at ${pg.name} or fix a time to visit. Send the form and we will get back to you.`,
  generalOption: 'Not sure yet',
  submitLabel: 'Send enquiry',
  submittingLabel: 'Sending…',
  whatsappLabel: 'Send on WhatsApp',
  directionsLabel: 'Open in Google Maps',
}

export const footerContent = {
  pageHeading: 'Explore',
  pgsHeading: 'Our residences',
  contactHeading: 'Get in touch',
  contactLink: { label: 'Contact', href: '#contact' },
  allPgsLabel: 'View all residences',
  topLabel: 'Back to top',
  mapsLabel: 'Open in Google Maps',
}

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
