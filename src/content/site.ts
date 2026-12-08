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
  eyebrow: '02 / ABOUT SHREE LAKSHMI',
  headingLines: ['A thoughtful approach', 'to everyday living.'] as const,
  storyLabel: 'MORE THAN ACCOMMODATION',
  storyHeading: 'A place that feels right.',
  storyPrimary:
    'At Shree Lakshmi PG, we believe that where you stay plays an important role in how you experience everyday life.',
  storySecondary:
    'We bring together thoughtfully managed accommodation for students and working professionals, with a focus on comfortable and welcoming living spaces.',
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

/**
 * About media — leave `src` empty for the beige placeholder.
 * Set `src` to a public path when client photography is ready.
 */
export const aboutMedia = {
  src: '',
  alt: 'Placeholder for Shree Lakshmi PG photography — replace with an approved property image',
  note: 'Photography placeholder — replace when assets are ready',
  objectPosition: 'center',
} as const
