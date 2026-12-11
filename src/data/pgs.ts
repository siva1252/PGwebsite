/**
 * Every PG on the site lives here. The chooser page (`/`) and each PG page
 * (`/pg/:slug`) are built only from this file: to add, remove or edit a PG,
 * change its record below — no component needs to change.
 *
 * PLACEHOLDERS TO CONFIRM WITH THE CLIENT BEFORE GOING LIVE:
 *  - Every `price` (monthly rent) is a sample figure.
 *  - Ramanareddy PG and Sai Residency PG addresses, facts and facility lists
 *    are samples. Shree Lakshmi PG's address, rooms, meals and facilities are
 *    the client-confirmed details from the earlier site.
 *  - All photographs are temporary Pexels stock, not the real buildings.
 */

export type FacilityId =
  | 'meals'
  | 'wifi'
  | 'laundry'
  | 'cleaning'
  | 'cctv'
  | 'water'
  | 'fridge'
  | 'hotWater'
  | 'kitchen'
  | 'storage'
  | 'powerBackup'
  | 'parking'

export type Facility = { id: FacilityId; name: string; detail: string }

/** Plain-language names and one-line details for every facility a PG can list. */
export const facilityCatalog: Record<FacilityId, Facility> = {
  meals: { id: 'meals', name: 'Home-style food', detail: 'Breakfast and dinner every day' },
  wifi: { id: 'wifi', name: 'Wi-Fi', detail: 'High-speed internet in every room' },
  laundry: { id: 'laundry', name: 'Washing machine', detail: 'Free for all residents' },
  cleaning: { id: 'cleaning', name: 'Daily cleaning', detail: 'Rooms and common areas swept daily' },
  cctv: { id: 'cctv', name: 'CCTV security', detail: 'Cameras on every floor' },
  water: { id: 'water', name: 'Drinking water', detail: 'Water filter on every floor' },
  fridge: { id: 'fridge', name: 'Refrigerator', detail: 'Shared fridge on every floor' },
  hotWater: { id: 'hotWater', name: 'Hot water', detail: 'Geysers in every washroom' },
  kitchen: { id: 'kitchen', name: 'Self-cooking space', detail: 'Cook your own meals any time' },
  storage: { id: 'storage', name: 'Personal storage', detail: 'Your own rack or cupboard' },
  powerBackup: { id: 'powerBackup', name: 'Power backup', detail: 'Lights and fans stay on' },
  parking: { id: 'parking', name: 'Two-wheeler parking', detail: 'Space for your bike or scooter' },
}

export type MealTiming = { meal: string; days: string; time: string }

/** Client-confirmed meal plan (Shree Lakshmi PG). No-break spaces keep times together. */
const standardMeals: readonly MealTiming[] = [
  { meal: 'Breakfast', days: 'Every day', time: '8:00 AM – 10:00 AM' },
  { meal: 'Lunch', days: 'Saturday & Sunday', time: '1:00 PM – 2:00 PM' },
  { meal: 'Dinner', days: 'Every day', time: '8:00 PM – 10:00 PM' },
]

export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const
export type Weekday = (typeof WEEKDAYS)[number]

export type Photo = {
  src: string
  alt: string
  position?: string
  /** Intrinsic size, used to reserve space before the image loads. */
  width: number
  height: number
}

export type Room = {
  id: string
  name: string
  /** People sharing the room; 1 = private room. */
  sharing: number
  /** Monthly rent in rupees. */
  price: number
  summary: string
  includes: readonly string[]
  photo: Photo
}

export type Pg = {
  slug: string
  name: string
  /** Short line under the name on the chooser and in the hero. */
  tagline: string
  /** Shown on the chooser and in the hero, e.g. "Pune, Maharashtra". */
  location: string
  /** Full address for the Contact section and directions. */
  address: string
  /** Google Maps search text for the map and "Get directions". */
  mapsQuery: string
  hero: Photo
  about: {
    /** Section heading, one entry per line. */
    headingLines: readonly [string, string]
    /** Two short paragraphs: the story, then what living there is like. */
    paragraphs: readonly [string, string]
    /** Optional line about what is nearby. */
    nearby?: string
    /** Tall photograph beside the story and a smaller one beneath it. */
    photos: { main: Photo; detail: Photo }
  }
  /** Three short facts shown under About, e.g. { value: '2020', label: 'Running since' }. */
  facts: readonly { value: string; label: string }[]
  rooms: readonly Room[]
  facilities: readonly FacilityId[]
  meals: readonly MealTiming[]
  /** Days non-vegetarian food is served; leave empty when it is not. */
  nonVegDays: readonly Weekday[]
  /** Short notes under the food timings. */
  mealNotes: readonly string[]
  /** Plain house rules / good-to-know points. */
  goodToKnow: readonly string[]
  /** Caption under the map when it pins an area or landmark rather than the building. */
  mapNote?: string
}

const photo = (src: string, alt: string, position?: string, width = 1400, height = 934): Photo => ({
  src,
  alt: `${alt} (sample photo)`,
  position,
  width,
  height,
})

/** Portrait photographs used in the About section. */
const portrait = (src: string, alt: string, position?: string) => photo(src, alt, position, 1400, 2100)

export const pgs: readonly Pg[] = [
  {
    slug: 'ramanareddy-pg',
    name: 'Ramanareddy PG',
    tagline: 'Peaceful rooms with home-style food',
    location: 'Pune, Maharashtra',
    address: 'Pune, Maharashtra',
    mapsQuery: 'Pune, Maharashtra',
    mapNote: 'The map shows the area. Call us for exact directions.',
    hero: photo('/images/properties/pg-02-main.webp', 'Bright bedroom with a wooden bed and ceiling fan'),
    about: {
      headingLines: ['A calm, clean place', 'to call home.'],
      paragraphs: [
        'Ramanareddy PG is a family-run home for students and working professionals in Pune. Rooms are bright and airy, food is cooked fresh every day, and the building is looked after daily.',
        'Come and see the rooms before you decide. We are happy to show you around.',
      ],
      photos: {
        main: portrait('/images/properties/pg-02-main.webp', 'Bright bedroom with a wooden bed and ceiling fan', '40% center'),
        detail: portrait('/images/properties/pg-02-secondary.webp', 'Bedroom with an armchair and wooden floor'),
      },
    },
    facts: [
      { value: '3', label: 'Room types' },
      { value: '2', label: 'Meals a day' },
      { value: '24×7', label: 'CCTV security' },
    ],
    rooms: [
      {
        id: 'single',
        name: 'Single Room',
        sharing: 1,
        price: 12000,
        summary: 'Your own private room with a bed, desk and cupboard.',
        includes: ['Bed with mattress', 'Study table and chair', 'Cupboard', 'Breakfast and dinner'],
        photo: photo('/images/properties/pg-01-hero-3.webp', 'Private room with a bed and cupboard'),
      },
      {
        id: 'two-sharing',
        name: 'Two Sharing',
        sharing: 2,
        price: 8500,
        summary: 'A shared room for two, with a separate bed and storage for each.',
        includes: ['Separate bed for each', 'Personal cupboard', 'Breakfast and dinner', 'Daily cleaning'],
        photo: photo('/images/facilities/rooms-twin.webp', 'Room with two single beds'),
      },
      {
        id: 'three-sharing',
        name: 'Three Sharing',
        sharing: 3,
        price: 6500,
        summary: 'The best-value option: a spacious room shared by three.',
        includes: ['Separate bed for each', 'Personal storage rack', 'Breakfast and dinner', 'Daily cleaning'],
        photo: photo('/hob-1.webp', 'Spacious shared room with beds and desks'),
      },
    ],
    facilities: ['meals', 'wifi', 'laundry', 'cleaning', 'cctv', 'water', 'hotWater', 'storage', 'powerBackup', 'parking'],
    meals: standardMeals,
    nonVegDays: ['Wednesday', 'Sunday'],
    mealNotes: ['Menu changes every day', 'Vegetarian food; non-veg on Wednesday and Sunday'],
    goodToKnow: [
      'Rent is paid monthly',
      'A refundable deposit is taken at joining',
      'Visit any day between 10 AM and 7 PM',
    ],
  },
  {
    slug: 'shree-lakshmi-pg',
    name: 'Shree Lakshmi PG',
    tagline: 'Comfortable living since 2020',
    location: 'Pune, Maharashtra',
    address: 'Near Ganga Constella Society, Kharadi, Pune, Maharashtra – 411014',
    mapsQuery: 'Ganga Constella Society, Kharadi, Pune 411014',
    mapNote: 'Map shows Ganga Constella Society — the residence is nearby.',
    hero: photo('/images/properties/pg-01-main.webp', 'Bright bedroom with sheer curtains'),
    about: {
      headingLines: ['A place built around', 'comfortable living.'],
      paragraphs: [
        'Since 2020, Shree Lakshmi PG has been providing accommodation for students and working professionals in Kharadi, Pune.',
        'Owned and managed by Pawan Reddy, Shree Lakshmi PG focuses on comfortable accommodation, thoughtfully managed everyday facilities and a welcoming living environment.',
      ],
      nearby: 'Conveniently located near EON IT Park, World Trade Center Pune and Global Business Hub.',
      photos: {
        main: portrait('/images/about-main.webp', 'Bright bedroom with white bedding beneath a daylit window', 'center 62%'),
        detail: portrait('/images/about-detail.webp', 'Sunlit lounge with a cream sofa and round wooden table', 'center 58%'),
      },
    },
    facts: [
      { value: '2020', label: 'Established' },
      { value: 'Pawan Reddy', label: 'Owned & managed by' },
      { value: 'CCTV coverage on every floor and in common spaces.', label: 'Privacy & security' },
    ],
    rooms: [
      {
        id: 'two-sharing',
        name: 'Two Sharing',
        sharing: 2,
        price: 9000,
        summary: 'A shared room for two, with an individual bed and storage rack each.',
        includes: ['Individual bed', 'Personal storage rack', 'Breakfast and dinner', 'Daily cleaning'],
        photo: photo('/images/facilities/rooms-twin.webp', 'Room with two single beds'),
      },
      {
        id: 'three-sharing',
        name: 'Three Sharing',
        sharing: 3,
        price: 7000,
        summary: 'A larger shared room for three, at a lower monthly rent.',
        includes: ['Individual bed', 'Personal storage rack', 'Breakfast and dinner', 'Daily cleaning'],
        photo: photo('/images/facilities/rooms-twin-2.webp', 'Daylit shared bedroom'),
      },
    ],
    facilities: ['meals', 'laundry', 'cleaning', 'cctv', 'water', 'fridge', 'hotWater', 'kitchen', 'storage'],
    meals: standardMeals,
    nonVegDays: ['Wednesday', 'Sunday'],
    mealNotes: [
      'Breakfast and dinner menus change every day',
      'Dinner: chapati, rice, dal, curry, pickle and salad',
      'Non-veg on Wednesday and Sunday',
    ],
    goodToKnow: [
      'Each flat has two washrooms and two toilets',
      'Water filter and fridge on every floor',
      'Rent is paid monthly',
    ],
  },
  {
    slug: 'sai-residency-pg',
    name: 'Sai Residency PG',
    tagline: 'Modern rooms for working professionals',
    location: 'Pune, Maharashtra',
    address: 'Pune, Maharashtra',
    mapsQuery: 'Pune, Maharashtra',
    mapNote: 'The map shows the area. Call us for exact directions.',
    hero: photo('/images/properties/pg-03-main.webp', 'Modern bedroom with a wooden bed and string lights'),
    about: {
      headingLines: ['Simple, modern and', 'close to work.'],
      paragraphs: [
        'Sai Residency PG offers modern, well-kept rooms for students and working professionals in Pune.',
        'Fast Wi-Fi, power backup and fresh meals mean you can settle in from day one.',
      ],
      photos: {
        main: portrait('/images/properties/pg-03-main.webp', 'Modern bedroom with a wooden bed and string lights', '45% center'),
        detail: portrait('/images/properties/pg-03-secondary.webp', 'Neatly made bed with soft pillows'),
      },
    },
    facts: [
      { value: '3', label: 'Room types' },
      { value: 'Fast', label: 'Wi-Fi' },
      { value: '24×7', label: 'Power backup' },
    ],
    rooms: [
      {
        id: 'single',
        name: 'Single Room',
        sharing: 1,
        price: 13000,
        summary: 'A private room for one, ideal for working from home.',
        includes: ['Bed with mattress', 'Work desk and chair', 'Cupboard', 'Breakfast and dinner'],
        photo: photo('/images/properties/pg-04-main.webp', 'Private room with a metal bed frame', 'center 40%'),
      },
      {
        id: 'two-sharing',
        name: 'Two Sharing',
        sharing: 2,
        price: 9500,
        summary: 'A comfortable room for two with plenty of storage.',
        includes: ['Separate bed for each', 'Personal cupboard', 'Breakfast and dinner', 'Wi-Fi'],
        photo: photo('/images/facilities/rooms-twin-2.webp', 'Room with two beds and warm lighting'),
      },
      {
        id: 'three-sharing',
        name: 'Three Sharing',
        sharing: 3,
        price: 7500,
        summary: 'A spacious shared room — the most affordable choice.',
        includes: ['Separate bed for each', 'Personal storage rack', 'Breakfast and dinner', 'Wi-Fi'],
        photo: photo('/hob-1.webp', 'Spacious shared room with desks'),
      },
    ],
    facilities: ['meals', 'wifi', 'laundry', 'cleaning', 'cctv', 'water', 'fridge', 'hotWater', 'powerBackup', 'parking'],
    meals: standardMeals,
    nonVegDays: [],
    mealNotes: ['Menu changes every day', 'Tell us about any food preferences when you join'],
    goodToKnow: [
      'Rent is paid monthly',
      'A refundable deposit is taken at joining',
      'Visit any day between 10 AM and 7 PM',
    ],
  },
]

export const getPg = (slug: string | undefined) => pgs.find((pg) => pg.slug === slug)

/** "₹8,500" in Indian digit grouping. */
export const formatRent = (amount: number) => `₹${amount.toLocaleString('en-IN')}`

export const lowestRent = (pg: Pg) => Math.min(...pg.rooms.map((room) => room.price))

export const sharingLabel = (sharing: number) =>
  sharing === 1 ? 'Private room' : `${sharing} people per room`
