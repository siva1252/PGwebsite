/** Site-wide content and configurable media paths. */

export const brand = {
  name: 'Shree Lakshmi',
  nameLine: 'SHREE LAKSHMI',
  tagline: 'PG ACCOMMODATION',
  locationShort: 'Kharadi, Pune',
  locationFull: 'Kharadi · Pune · 411014',
  nearLandmark: 'near Ganga Constella Society',
} as const

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Residences', href: '#residences' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Contact', href: '#contact' },
] as const

export const heroContent = {
  eyebrow: 'SHREE LAKSHMI PG · KHARADI, PUNE',
  eyebrowMobile: 'KHARADI, PUNE · 411014',
  headingLine1: 'A place to live.',
  headingLine2: 'A place to belong.',
  description:
    'Comfortable accommodation for students and working professionals, designed around everyday living.',
  primaryCta: {
    label: 'Explore Our Residences',
    href: '#residences',
  },
  secondaryCta: {
    label: 'Get in Touch',
    href: '#contact',
  },
  location: 'KHARADI · PUNE · 411014',
  enquireCta: {
    label: 'Enquire Now',
    href: '#contact',
  },
} as const

/**
 * Temporary hero photograph — replace `src` when client photography is ready.
 * Do not present this image as an actual Shree Lakshmi PG property photo.
 */
export const heroMedia = {
  src: '/hob-1.webp',
  alt: 'Illustrative boutique accommodation interior used as a temporary stand-in until Shree Lakshmi PG photography is supplied',
  caption: 'YOUR SPACE. YOUR COMFORT.',
  creditNote: 'Temporary imagery — replace with property photography',
  objectPosition: 'center 42%',
} as const

export const aboutContent = {
  eyebrow: 'A LITTLE ABOUT US',
  headingLines: ['A place built around', 'comfortable living.'] as const,
  storyLabel: 'MORE THAN ACCOMMODATION',
  storyHeading: 'A place that feels right.',
  storyPrimary:
    'Since 2020, Shree Lakshmi PG has been providing accommodation for students and working professionals in Kharadi, Pune.',
  storySecondary:
    'Owned and managed by Pawan Reddy, Shree Lakshmi PG focuses on comfortable accommodation, thoughtfully managed everyday facilities and a welcoming living environment.',
  /** Walking distance is unverified, so the line says "near" only. */
  locationLine:
    'Conveniently located near EON IT Park, World Trade Center Pune and Global Business Hub.',
  facts: {
    establishedLabel: 'ESTABLISHED',
    ownerLabel: 'OWNED & MANAGED BY',
    securityLabel: 'PRIVACY & SECURITY',
    securityValue: 'CCTV coverage on every floor and in common spaces.',
  },
  cta: {
    label: 'Discover our residences',
    href: '#residences',
  },
  statement: 'Good living begins with feeling at home.',
  nextLabel: 'FIND YOUR SPACE',
  nextHeading: 'Four residences. One welcoming experience.',
  nextDescription:
    'Explore the Shree Lakshmi PG residences and discover the space that feels right for you.',
  nextCta: {
    label: 'Explore our residences',
    href: '#residences',
  },
} as const

export const residencesContent = {
  eyebrow: '03 / OUR RESIDENCES',
  headingLines: ['Find the place that', 'feels like yours.'] as const,
  description:
    'Four residences. One welcoming experience. Explore the Shree Lakshmi PG residences and discover the space that feels right for you.',
  scrollHint: 'Scroll to explore',
  swipeHint: 'Swipe to explore',
  exploreLabel: 'Explore property',
  draftLabel: 'Details coming soon',
  draftLocation: 'Location to be announced',
  photoNote: 'Illustrative photography — property images to follow',
} as const

export const facilitiesContent = {
  eyebrow: '04 / THE LIVING EXPERIENCE',
  headingLines: ['Everything you need', 'for everyday living.'] as const,
  description:
    'Thoughtfully arranged spaces and everyday conveniences that make living at Shree Lakshmi PG comfortable and convenient.',
  scrollHint: 'Scroll to explore',
  swipeHint: 'Swipe to explore',
  exploreLabel: 'Explore',
  closeLabel: 'Close',
  photoNote: 'Illustrative photography — facility images to follow',
} as const

/** Template copy for every `/properties/:slug` page; property facts live in `data/properties.ts`. */
export const propertyPageContent = {
  backLabel: 'All residences',
  enquireLabel: 'Enquire about this residence',
  photoPlaceholder: 'Photograph to follow',
  photoNote: 'Illustrative photography — property images to follow',
  facilityPhotoNote: 'Illustrative photography — facility images to follow',
  introduction: { eyebrow: 'THE RESIDENCE' },
  location: {
    eyebrow: 'THE LOCATION',
    heading: 'Well connected to everyday life.',
    addressLabel: 'Address',
    landmarkLabel: 'Landmark',
    nearbyHeading: 'Nearby business hubs',
    directionsLabel: 'Get directions',
    mapLabel: 'Open in Google Maps',
  },
  facilities: {
    eyebrow: 'SHARED LIVING',
    heading: 'Everything you need for everyday living.',
  },
  gallery: {
    eyebrow: 'PHOTOGRAPHY',
    heading: 'A closer look.',
  },
  enquiry: {
    eyebrow: 'ENQUIRE',
    description:
      'Send us a message about this residence and we’ll get back to you with availability and details.',
  },
  status: {
    draftTitle: 'Details coming soon',
    draftMessage:
      'This Shree Lakshmi PG residence is being prepared for listing. Its photographs, location and details will be published here soon.',
    missingTitle: 'Residence not found',
    missingMessage:
      'We couldn’t find that page. Explore the Shree Lakshmi PG residences from the homepage.',
    viewAll: 'View all residences',
    contact: 'Get in touch',
  },
} as const

/**
 * Temporary illustrative stock photography (Pexels License) — not Shree Lakshmi PG.
 * Replace `src` with approved property photography; set `src: ''` for the sand placeholder.
 */
export const aboutMedia = {
  main: {
    src: '/images/about-main.webp',
    alt: 'Illustrative bright bedroom with white bedding beneath a daylit window, temporary stock photography',
    width: 1400,
    height: 2100,
    objectPosition: 'center 62%',
  },
  detail: {
    src: '/images/about-detail.webp',
    alt: 'Illustrative sunlit lounge with a cream sofa and round wooden table, temporary stock photography',
    width: 900,
    height: 1350,
    objectPosition: 'center 58%',
  },
  note: 'Illustrative photography — replace with property images',
} as const
