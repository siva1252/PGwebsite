import type { FacilityAvailability, Property, PropertyImage } from './properties'

/**
 * Shared facility information for every Shree Lakshmi PG residence.
 * Consumed by the homepage facilities gallery, its detail overlay and each
 * `/properties/:slug` page — describe a facility once, here.
 *
 * Everything below is confirmed by the client. Where details are not yet
 * confirmed (kitchen equipment, laundry hours, …) the data deliberately says
 * nothing rather than guessing; add them here when they are confirmed.
 *
 * Photographs are TEMPORARY Pexels stock (Pexels License), illustrative only.
 * A residence replaces them through `Property.facilityOverrides`.
 */

export type FacilityId = 'mess' | 'rooms' | 'kitchen' | 'laundry' | 'bathrooms' | 'commonAreas'

export type FacilityTiming = {
  meal: string
  days: string
  time: string
}

export type FacilityFeatureGroup = {
  heading: string
  items: readonly string[]
  note?: string
}

export type RoomConfiguration = {
  id: string
  label: string
  /** Residents sharing the room. */
  occupancy: number
  /** Unconfirmed arrangements stay in the data but are never shown. */
  verified: boolean
}

export type Facility = {
  id: FacilityId
  /** Short name used on cards, e.g. "Our Mess". */
  name: string
  /** Editorial heading for the overlay and property pages. */
  title: string
  shortDescription: string
  fullDescription: string
  images: readonly PropertyImage[]
  features: readonly FacilityFeatureGroup[]
  timings?: readonly FacilityTiming[]
  notes?: readonly string[]
  /** Where the facility is provided, e.g. "In every flat". */
  availability?: string
}

export const WEEKDAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const

export type Weekday = (typeof WEEKDAYS)[number]

export const mealPlan = {
  timings: [
    // No-break spaces keep each time and its AM/PM together on narrow screens.
    { meal: 'Breakfast', days: 'Every day', time: '8:00\u00a0AM – 10:00\u00a0AM' },
    { meal: 'Lunch', days: 'Saturday & Sunday', time: '1:00\u00a0PM – 2:00\u00a0PM' },
    { meal: 'Dinner', days: 'Every day', time: '8:00\u00a0PM – 10:00\u00a0PM' },
  ],
  nonVegDays: ['Wednesday', 'Sunday'],
  menu: ['Breakfast menu changes every day', 'Dinner menu changes every day'],
  dinnerIncludes: ['Chapatis', 'Rice', 'Dal', 'Curry', 'Pickle', 'Salad'],
} as const satisfies {
  timings: readonly FacilityTiming[]
  nonVegDays: readonly Weekday[]
  menu: readonly string[]
  dinnerIncludes: readonly string[]
}

export const roomConfigurations: readonly RoomConfiguration[] = [
  { id: 'two-sharing', label: 'Two-sharing room', occupancy: 2, verified: true },
  { id: 'three-sharing', label: 'Three-sharing room', occupancy: 3, verified: true },
  // Mentioned separately by the client; confirm before listing it as its own room type.
  { id: 'separate-two-sharing', label: 'Separate two-sharing room', occupancy: 2, verified: false },
]

const verifiedRooms = roomConfigurations.filter((room) => room.verified)

export const residentAmenities = ['Individual bed', 'Personal storage rack'] as const

export const flatFacilities = [
  'Two washrooms',
  'Two toilets',
  'Geysers in both washrooms',
] as const

export const securityInfo = {
  cctv: ['CCTV cameras on every floor', 'CCTV coverage in common spaces'],
  maintenance: ['Daily sweeping and cleaning'],
} as const

const stock = (
  file: string,
  alt: string,
  width: number,
  height: number,
  credit: string,
  objectPosition?: string,
): PropertyImage => ({
  src: `/images/facilities/${file}.webp`,
  alt: `${alt}, temporary stock photography`,
  width,
  height,
  credit,
  objectPosition,
  temporary: true,
})

export const facilities: readonly Facility[] = [
  {
    id: 'mess',
    name: 'Our Mess',
    title: 'Our Mess',
    shortDescription:
      'Enjoy daily meals with a changing menu and a convenient meal schedule designed around everyday living.',
    fullDescription:
      'Enjoy daily meals with a changing menu and a convenient meal schedule designed around everyday living. Breakfast and dinner are served every day, with lunch on weekends.',
    images: [
      stock('mess-dining', 'Illustrative dining area with long tables', 1400, 1050, 'Kindel Media · Pexels 7651707'),
      stock('mess-breakfast', 'Illustrative breakfast plate of poha', 1000, 1250, 'Shahbaz Ansari · Pexels 13041628', 'center 55%'),
      stock('mess-dinner', 'Illustrative dinner plate with roti, rice and dal', 1400, 788, 'Vivaan Rupani · Pexels 7351635'),
      stock('mess-serving', 'Illustrative steel serving bowls being carried on a tray', 1000, 1500, 'Anna Pou · Pexels 9345667', 'center 60%'),
    ],
    features: [
      { heading: 'Dinner includes', items: mealPlan.dinnerIncludes },
      { heading: 'Menu', items: mealPlan.menu },
    ],
    timings: mealPlan.timings,
    availability: 'Shared meal schedule',
  },
  {
    id: 'rooms',
    name: 'Comfortable Rooms',
    title: 'Your own space, your everyday comfort.',
    shortDescription:
      'Thoughtfully arranged sleeping and storage spaces designed to support comfortable everyday living.',
    fullDescription:
      'Thoughtfully arranged sleeping and storage spaces designed to support comfortable everyday living. Rooms are offered on a two-sharing and three-sharing basis.',
    images: [
      stock('rooms-twin', 'Illustrative shared bedroom with two single beds', 1400, 934, 'Ahmet ÇÖTÜR · Pexels 28054887'),
      stock('rooms-storage', 'Illustrative open storage shelves with folded clothes', 1000, 1250, 'Pexels 21835299'),
      stock('rooms-twin-2', 'Illustrative daylit bedroom with two beds', 1400, 934, 'Pexels 14025023'),
    ],
    features: [
      { heading: 'Room options', items: verifiedRooms.map((room) => room.label) },
      { heading: 'Every resident gets', items: residentAmenities },
      {
        heading: 'Shared in each flat',
        items: flatFacilities,
        note: 'Washrooms and toilets are shared by the residents of the flat.',
      },
    ],
    availability: 'In every flat',
  },
  {
    id: 'kitchen',
    name: 'Self-Cooking Space',
    title: 'Cook the way you like.',
    shortDescription:
      'A dedicated space where residents can prepare their own meals when they prefer to cook.',
    fullDescription:
      'A dedicated space where residents can prepare their own meals when they prefer to cook.',
    images: [
      stock('kitchen-1', 'Illustrative compact kitchen with a cooktop and shelves', 1400, 934, 'Alexander F Ungerer · Pexels 20943827'),
      stock('kitchen-2', 'Illustrative bright kitchen with a long counter', 1400, 934, 'Lisa Anna · Pexels 19878553'),
    ],
    features: [],
    notes: ['Ask us about the cooking space when you enquire about a residence.'],
  },
  {
    id: 'laundry',
    name: 'Laundry',
    title: 'Everyday laundry convenience.',
    shortDescription: 'Washing machines are available for residents.',
    fullDescription: 'Washing machines are available for residents.',
    images: [
      stock('laundry-1', 'Illustrative washing machine beside a utility sink', 1400, 934, 'Max Vakhtbovych · Pexels 8146199', 'center 85%'),
      stock('laundry-2', 'Illustrative utility room with a washing machine', 1400, 934, 'Alex Tyson · Pexels 19980200'),
    ],
    features: [],
  },
  {
    id: 'bathrooms',
    name: 'Bathrooms',
    title: 'Comfort in the everyday essentials.',
    shortDescription: 'Each flat includes shared washroom and toilet facilities.',
    fullDescription: 'Each flat includes shared washroom and toilet facilities.',
    images: [
      stock('bath-1', 'Illustrative tiled washroom with a shower and basin', 1400, 1048, 'Max Vakhtbovych · Pexels 8143708'),
      stock('bath-2', 'Illustrative washroom with a wall-mounted shower', 1400, 1128, 'Max Vakhtbovych · Pexels 7031575'),
    ],
    features: [{ heading: 'In every flat', items: flatFacilities }],
    availability: 'Shared within each flat',
  },
  {
    id: 'commonAreas',
    name: 'Everyday Essentials',
    title: 'Essentials within easy reach.',
    shortDescription:
      'A water filter and refrigerator on every floor, with sweeping and cleaning every day.',
    fullDescription:
      'Shared everyday conveniences on every floor, cleaning that is taken care of daily, and CCTV cameras on every floor and in common spaces.',
    images: [
      stock('common-water', 'Illustrative glass being filled with filtered water', 1400, 1050, 'Pexels 41320074'),
      stock('common-fridge', 'Illustrative refrigerator in a shared kitchen', 1400, 1050, 'Pexels 9551373'),
      stock('common-cleaning', 'Illustrative floor being mopped', 1000, 1500, 'Pexels 9462159', 'center 70%'),
      stock('security-cctv', 'Illustrative ceiling-mounted CCTV camera', 1400, 934, 'Alex Knight · Pexels 5589597'),
    ],
    features: [
      {
        heading: 'On every floor',
        items: ['Water filter', 'Refrigerator'],
        note: 'Shared by the residents of each floor.',
      },
      { heading: 'Every day', items: ['Sweeping and cleaning'] },
      { heading: 'Security', items: securityInfo.cctv },
    ],
  },
]

/**
 * The facilities shown for one residence, in display order. Shared details
 * apply only once the client confirms them for that residence; an override
 * can mark a facility available, unavailable or unverified, and replace its
 * description or photographs. Only `available` facilities are returned.
 */
export const resolveFacilities = (
  property: Pick<Property, 'facilityOverrides' | 'sharedFacilitiesConfirmed'>,
): readonly Facility[] =>
  facilities.flatMap((facility) => {
    const override = property.facilityOverrides?.[facility.id]
    const availability: FacilityAvailability =
      override?.availability ?? (property.sharedFacilitiesConfirmed ? 'available' : 'unverified')
    if (availability !== 'available') return []
    return [
      {
        ...facility,
        fullDescription: override?.description ?? facility.fullDescription,
        images: override?.images?.length ? override.images : facility.images,
      },
    ]
  })
