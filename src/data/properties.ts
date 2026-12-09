import type { FacilityId } from './facilities'

/**
 * Single source of truth for every Shree Lakshmi PG residence.
 * Powers the homepage gallery, `/properties/:slug` detail pages, the enquiry
 * form and the WhatsApp message. Adding a residence means adding a record here;
 * no page component needs to change.
 *
 * Only pg-01 has confirmed details. pg-02 – pg-04 are development drafts:
 * `published: false` keeps them out of enquiry options and renders their routes
 * as a controlled "details coming soon" page. Never copy pg-01's address,
 * description or photographs into a draft — fill in the real information and
 * flip `published` when the client provides it.
 *
 * Every image below is TEMPORARY Pexels stock photography (Pexels License),
 * used for visual testing only. None of it shows a Shree Lakshmi PG property.
 */

export type PropertyImage = {
  src: string
  alt: string
  width: number
  height: number
  objectPosition?: string
  credit: string
  /** Stand-in stock photography, never to be presented as the real residence. */
  temporary?: boolean
}

export type NearbyPlace = {
  name: string
  kind?: string
  /** Only verified figures; leave unset rather than estimate. */
  distance?: string
  travelTime?: string
  mapUrl?: string
}

export type PropertyLocation = {
  locality?: string
  city?: string
  state?: string
  postalCode?: string
  /** Street address, when the client confirms one. */
  address?: string
  landmark?: string
  summary?: string
  /** Google Maps search used when no verified map URL or coordinates exist. */
  mapsQuery?: string
  /** Verified Google Maps share link for the exact building. */
  mapUrl?: string
  /** Verified coordinates only — never estimated. */
  coordinates?: { latitude: number; longitude: number }
  /** Label under the map, saying what the pin actually marks. */
  mapNote?: string
  nearbyPlaces: readonly NearbyPlace[]
}

export type PropertyIntroduction = {
  heading: string
  paragraphs: readonly string[]
}

export type FacilityAvailability = 'available' | 'unavailable' | 'unverified'

export type FacilityOverride = {
  availability?: FacilityAvailability
  description?: string
  /** This residence's own photographs, replacing the shared set. */
  images?: readonly PropertyImage[]
}

export type Property = {
  id: string
  slug: string
  /** Earlier URLs that redirect to `slug`. */
  legacySlugs?: readonly string[]
  name: string
  shortName: string
  /** Display label, e.g. "Kharadi, Pune". */
  location: string
  /** One-line introduction used on cards and the detail hero. */
  description: string
  place: PropertyLocation
  introduction?: PropertyIntroduction
  /** Homepage card collage. */
  images: {
    main: PropertyImage
    secondary: PropertyImage
  }
  /** Detail hero: first image leads, up to three support it. Never repeat an image to fill a slot. */
  heroImages: readonly PropertyImage[]
  /** Further photographs of this residence only; the section hides when empty. */
  galleryImages: readonly PropertyImage[]
  /**
   * True once the client confirms the shared facilities in `facilities.ts`
   * apply to this residence. Until then only facilities marked `available`
   * below are shown.
   */
  sharedFacilitiesConfirmed: boolean
  facilityOverrides?: Partial<Record<FacilityId, FacilityOverride>>
  seo?: { title: string; description: string }
  /** True while `images` are stand-ins rather than client photography. */
  temporaryImages: boolean
  featured: boolean
  published: boolean
}

const pg01Main: PropertyImage = {
  src: '/images/properties/pg-01-main.webp',
  alt: 'Illustrative bedroom with sheer curtains and soft daylight, temporary stock photography',
  width: 1600,
  height: 1068,
  objectPosition: '40% center',
  credit: 'Max Vakhtbovych · Pexels 7546604',
  temporary: true,
}

const pg01Secondary: PropertyImage = {
  src: '/images/properties/pg-01-secondary.webp',
  alt: 'Illustrative living corner in the same apartment, a sofa beside tall sheer curtains, temporary stock photography',
  width: 900,
  height: 600,
  objectPosition: '38% center',
  credit: 'Max Vakhtbovych · Pexels 7546594 (same shoot)',
  temporary: true,
}

const pg01Bedroom: PropertyImage = {
  src: '/images/properties/pg-01-hero-3.webp',
  alt: 'Illustrative bedroom with a wide bed, wall-mounted TV and built-in wardrobe, temporary stock photography',
  width: 1200,
  height: 801,
  credit: 'Max Vakhtbovych · Pexels 7546592 (same shoot)',
  temporary: true,
}

const pg01StudyCorner: PropertyImage = {
  src: '/images/properties/pg-01-hero-4.webp',
  alt: 'Illustrative study corner with a white desk and chair beside a sofa and tall window, temporary stock photography',
  width: 1200,
  height: 801,
  objectPosition: '60% center',
  credit: 'Max Vakhtbovych · Pexels 7546596 (same shoot)',
  temporary: true,
}

const pg01Gallery: readonly PropertyImage[] = [
  {
    src: '/images/properties/pg-01-gallery-1.webp',
    alt: 'Illustrative room with floor-to-ceiling grey wardrobes and a sofa, temporary stock photography',
    width: 1400,
    height: 934,
    credit: 'Max Vakhtbovych · Pexels 7546607 (same shoot)',
    temporary: true,
  },
  {
    src: '/images/properties/pg-01-gallery-2.webp',
    alt: 'Illustrative wall desk with a reading lamp below a wall-mounted TV, temporary stock photography',
    width: 1400,
    height: 934,
    objectPosition: '30% center',
    credit: 'Max Vakhtbovych · Pexels 7546602 (same shoot)',
    temporary: true,
  },
  {
    src: '/images/properties/pg-01-gallery-3.webp',
    alt: 'Illustrative bathroom with a glass shower enclosure and washbasin, temporary stock photography',
    width: 1400,
    height: 934,
    credit: 'Max Vakhtbovych · Pexels 7546608 (same shoot)',
    temporary: true,
  },
]

const draftDetails = {
  location: '',
  description: '',
  place: { nearbyPlaces: [] },
  heroImages: [],
  galleryImages: [],
  sharedFacilitiesConfirmed: false,
  temporaryImages: true,
  featured: false,
  published: false,
} satisfies Partial<Property>

export const properties: Property[] = [
  {
    id: 'pg-01',
    slug: 'shree-lakshmi-pg',
    legacySlugs: ['shree-lakshmi-kharadi'],
    name: 'Shree Lakshmi PG',
    shortName: 'Kharadi',
    location: 'Kharadi, Pune',
    description: 'Comfortable accommodation in Kharadi.',
    place: {
      locality: 'Kharadi',
      city: 'Pune',
      postalCode: '411014',
      landmark: 'Near Ganga Constella Society',
      summary:
        'Located in Kharadi, Pune, near EON IT Park, World Trade Center Pune and Global Business Hub.',
      mapsQuery: 'Ganga Constella Society, Kharadi, Pune 411014',
      mapNote: 'Map shows Ganga Constella Society — the residence is nearby.',
      nearbyPlaces: [
        { name: 'EON IT Park', kind: 'Technology park' },
        { name: 'World Trade Center Pune', kind: 'Business centre' },
        { name: 'Global Business Hub', kind: 'Business centre' },
      ],
    },
    introduction: {
      heading: 'A comfortable place to make your own.',
      paragraphs: [
        'Shree Lakshmi PG is located in Kharadi, Pune, offering accommodation for students and working professionals.',
        'Established in 2020 and owned and managed by Pawan Reddy, the residence focuses on comfortable everyday living, practical facilities and a welcoming environment.',
      ],
    },
    images: { main: pg01Main, secondary: pg01Secondary },
    heroImages: [pg01Main, pg01Secondary, pg01Bedroom, pg01StudyCorner],
    galleryImages: pg01Gallery,
    sharedFacilitiesConfirmed: true,
    seo: {
      title: 'Shree Lakshmi PG · Kharadi, Pune',
      description:
        'PG accommodation for students and working professionals in Kharadi, Pune 411014, near Ganga Constella Society — daily meals, shared facilities and CCTV on every floor.',
    },
    temporaryImages: true,
    featured: true,
    published: true,
  },
  {
    ...draftDetails,
    id: 'pg-02',
    slug: 'residence-02',
    name: 'Residence 02',
    shortName: 'Residence 02',
    images: {
      main: {
        src: '/images/properties/pg-02-main.webp',
        alt: 'Illustrative daylit bedroom with a wooden bed frame and ceiling fan, temporary stock photography',
        width: 1600,
        height: 1200,
        objectPosition: '40% center',
        credit: 'Peter Vang · Pexels 35430059',
      },
      secondary: {
        src: '/images/properties/pg-02-secondary.webp',
        alt: 'Illustrative reverse view of the same bedroom with an armchair beside the bed, temporary stock photography',
        width: 900,
        height: 676,
        objectPosition: '18% center',
        credit: 'Peter Vang · Pexels 35430057 (same room)',
      },
    },
  },
  {
    ...draftDetails,
    id: 'pg-03',
    slug: 'residence-03',
    name: 'Residence 03',
    shortName: 'Residence 03',
    images: {
      main: {
        src: '/images/properties/pg-03-main.webp',
        alt: 'Illustrative bedroom with a wooden bed frame and soft grey linens, temporary stock photography',
        width: 1600,
        height: 1068,
        objectPosition: '45% center',
        credit: 'Pavel Danilyuk · Pexels 7055757',
      },
      secondary: {
        src: '/images/properties/pg-03-secondary.webp',
        alt: 'Illustrative close view of the same bed with linen cushions, temporary stock photography',
        width: 900,
        height: 602,
        objectPosition: '30% center',
        credit: 'Pavel Danilyuk · Pexels 7055754 (same room)',
      },
    },
  },
  {
    ...draftDetails,
    id: 'pg-04',
    slug: 'residence-04',
    name: 'Residence 04',
    shortName: 'Residence 04',
    images: {
      main: {
        src: '/images/properties/pg-04-main.webp',
        alt: 'Illustrative bedroom with a metal bed frame in warm afternoon light, temporary stock photography',
        width: 1600,
        height: 1066,
        objectPosition: '55% center',
        credit: 'Letícia Alvares · Pexels 31145680',
      },
      secondary: {
        src: '/images/properties/pg-04-secondary.webp',
        alt: 'Illustrative detail of a mug on a wooden tray resting on the same bed linen, temporary stock photography',
        width: 800,
        height: 1200,
        objectPosition: 'center 65%',
        credit: 'Letícia Alvares · Pexels 31145673 (same room)',
      },
    },
  },
]

export const getPropertyBySlug = (slug: string | undefined) =>
  slug
    ? properties.find((property) => property.slug === slug || property.legacySlugs?.includes(slug))
    : undefined

export const propertyPath = (property: Pick<Property, 'slug'>) => `/properties/${property.slug}`

export const formatIndex = (index: number, total = properties.length) =>
  `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

/** "Kharadi, Pune 411014" from whichever parts are known. */
export const formatPlace = (place: PropertyLocation) =>
  [[place.locality, place.city].filter(Boolean).join(', '), place.postalCode]
    .filter(Boolean)
    .join(' ')

/** Verified link first, then verified coordinates, then a search for the confirmed address. */
export const placeMapUrl = (place: PropertyLocation) => {
  if (place.mapUrl) return place.mapUrl
  if (place.coordinates) {
    const { latitude, longitude } = place.coordinates
    return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
  }
  return place.mapsQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapsQuery)}`
    : null
}

export const placeDirectionsUrl = (place: PropertyLocation) => {
  const destination = place.coordinates
    ? `${place.coordinates.latitude},${place.coordinates.longitude}`
    : place.mapsQuery
  return destination
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`
    : null
}

/** Keyless embed of the same destination; `null` hides the map preview. */
export const placeEmbedUrl = (place: PropertyLocation) => {
  const query = place.coordinates
    ? `${place.coordinates.latitude},${place.coordinates.longitude}`
    : place.mapsQuery
  return query ? `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed` : null
}
