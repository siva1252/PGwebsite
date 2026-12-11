import type { Pg } from '../data/pgs'

/**
 * Template copy for every PG page (`/pg/:slug`). Anything that differs
 * between PGs lives in `data/pgs.ts`; this file holds the shared wording.
 */

/** In page order: the room prices come straight after the hero. */
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Rooms', href: '#residences' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Contact', href: '#contact' },
] as const

export const allPgsLabel = 'All PGs'
export const enquireCta = { label: 'Enquire Now', href: '#contact' } as const

/** "RAMANAREDDY PG" style lockup line for the header and footer wordmark. */
export const brandLine = (pg: Pg) => pg.name.toUpperCase()
export const brandTag = 'PG ACCOMMODATION'

export const aboutContent = (pg: Pg) => ({
  eyebrow: '03 / A LITTLE ABOUT US',
  storyLabel: 'MORE THAN ACCOMMODATION',
  storyHeading: 'A place that feels right.',
  cta: { label: 'See the facilities', href: '#facilities' },
  statement: 'Good living begins with feeling at home.',
  nextLabel: 'FIND YOUR SPACE',
  nextHeading:
    pg.rooms.length === 1
      ? 'One room type. One welcoming home.'
      : `${pg.rooms.length} room types. One welcoming home.`,
  nextDescription: `Compare the rooms at ${pg.name}, with the monthly rent shown on every room.`,
  nextCta: { label: 'Explore the rooms', href: '#residences' },
  photoNote: 'Sample photography — real photos coming soon',
})

export const facilitiesContent = {
  eyebrow: '04 / THE LIVING EXPERIENCE',
  headingLines: ['Everything you need', 'for everyday living.'] as const,
  description: (pg: Pg) =>
    `Thoughtfully arranged spaces and everyday conveniences that make living at ${pg.name} comfortable.`,
  scrollHint: 'Scroll to explore',
  swipeHint: 'Swipe to explore',
  exploreLabel: 'Explore',
  closeLabel: 'Close',
  photoNote: 'Sample photography — facility photos coming soon',
}

export const contactContent = {
  eyebrow: '05 / GET IN TOUCH',
  headingLines: ['Let’s find a room', 'that feels like yours.'] as const,
  description: (pg: Pg) =>
    `Looking for a PG in ${pg.location.split(',')[0]}? We’d be happy to show you around ${pg.name} and help you pick the right room.`,
  closing: 'We look forward to welcoming you.',
  formEyebrow: 'SEND AN ENQUIRY',
  formHeadingLines: ['Tell us what', 'you’re looking for.'] as const,
  generalOption: 'General enquiry / Help me choose',
  submitLabel: 'SEND ENQUIRY',
  submittingLabel: 'SENDING',
  whatsappLabel: 'ENQUIRE VIA WHATSAPP',
}

export const locationContent = {
  eyebrow: 'HOW TO FIND US',
  heading: (pg: Pg) => `Visit ${pg.name}.`,
  directionsLabel: 'Open in Google Maps',
}

export const footerContent = {
  exploreHeading: 'Explore',
  pgsHeading: 'Our PGs',
  allPgsLabel: 'See all PGs',
  contactHeading: 'Get in Touch',
  mapsLabel: 'Open in Google Maps',
  backToTop: 'Back to top',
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
