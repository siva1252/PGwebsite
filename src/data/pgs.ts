/**
 * Every PG on the site lives here. The chooser page (`/`) and each PG page
 * (`/pg/:slug`) are built only from this file: to add, remove or edit a PG,
 * change its record below — no component needs to change.
 *
 * PLACEHOLDERS TO CONFIRM WITH THE CLIENT BEFORE GOING LIVE:
 *  - Every `price` (monthly rent) is a sample figure.
 *  - The `single-attached`, `two-attached` and `large-single` rooms are samples that
 *    show how "Show more" works. Replace or delete them.
 *  - Shree Lakshmi PG: only Two Sharing and Three Sharing are confirmed room types.
 *    Its `single`, `large-single`, `large-two` and `single-balcony` rooms are samples.
 *  - Ramanareddy PG and Sai Residency PG addresses, facts and facility lists
 *    are samples. Shree Lakshmi PG's address, meals and facilities are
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
  /** Three plain facts shown under About, e.g. { label: 'Food', value: 'Breakfast and dinner every day.' }. */
  facts: readonly { value: string; label: string }[]
  /** The first three are always shown; the rest sit behind "Show more rooms". */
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
      headingLines: ['A family-run PG', 'in Pune.'],
      paragraphs: [
        'Students and working professionals stay with us. The food is cooked fresh every day, and the rooms and common areas are cleaned daily.',
        'Come and see the rooms before you decide. We will show you around.',
      ],
      photos: {
        main: photo('/images/rooms/room-window-fan.webp', 'Bedroom with a window, wooden bed and ceiling fan', undefined, 1400, 1050),
        detail: photo('/images/facilities/mess-serving.webp', 'Home-cooked dishes carried on a steel tray', 'center 60%', 1000, 1500),
      },
    },
    facts: [
      { label: 'Food', value: 'Breakfast and dinner every day, and lunch on weekends.' },
      { label: 'Security', value: 'CCTV cameras on every floor.' },
      { label: 'Visiting', value: 'Any day, between 10 AM and 7 PM.' },
    ],
    rooms: [
      {
        id: 'single',
        name: 'Single Room',
        sharing: 1,
        price: 12000,
        summary: 'Your own private room with a bed, desk and cupboard.',
        includes: ['Bed with mattress', 'Study table and chair', 'Cupboard', 'Breakfast and dinner'],
        photo: photo('/images/rooms/room-bookshelf.webp', 'Private room with a bed and an open shelf'),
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
        summary: 'A bigger room shared by three, at the lowest rent.',
        includes: ['Separate bed for each', 'Personal storage rack', 'Breakfast and dinner', 'Daily cleaning'],
        photo: photo('/hob-1.webp', 'Shared room with beds and desks', undefined, 1200, 900),
      },
      {
        id: 'single-attached',
        name: 'Single, Attached Bath',
        sharing: 1,
        price: 14000,
        summary: 'A private room with its own washroom.',
        includes: ['Private washroom', 'Bed with mattress', 'Cupboard', 'Breakfast and dinner'],
        photo: photo('/images/rooms/room-tiled-fan.webp', 'Tiled room with a bed and a standing fan'),
      },
      {
        id: 'two-attached',
        name: 'Two Sharing, Attached Bath',
        sharing: 2,
        price: 10000,
        summary: 'A room for two with a washroom you share only with your roommate.',
        includes: ['Private washroom', 'Separate bed for each', 'Personal cupboard', 'Breakfast and dinner'],
        photo: photo('/images/facilities/rooms-twin-2.webp', 'Room with two beds and a window'),
      },
      {
        id: 'large-single',
        name: 'Large Single Room',
        sharing: 1,
        price: 13500,
        summary: 'A private room with extra space to sit and work.',
        includes: ['Bed with mattress', 'Armchair', 'Cupboard', 'Breakfast and dinner'],
        photo: photo('/images/properties/pg-02-secondary.webp', 'Large room with a bed, cupboard and armchair', undefined, 900, 676),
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
      headingLines: ['In Kharadi', 'since 2020.'],
      paragraphs: [
        'Pawan Reddy owns and manages Shree Lakshmi PG. Students and working professionals have been staying here since 2020.',
        'Everyone gets their own bed and storage rack. Breakfast and dinner are included, and there is a kitchen if you want to cook for yourself.',
      ],
      nearby: 'EON IT Park, World Trade Center Pune and Global Business Hub are nearby.',
      photos: {
        main: photo('/images/about-main.webp', 'Bedroom with white bedding beneath a window', 'center 62%', 1400, 2100),
        detail: photo('/images/facilities/mess-dinner.webp', 'Dinner plate with roti, rice and dal', '60% center', 1400, 788),
      },
    },
    facts: [
      { label: 'Food', value: 'Breakfast and dinner every day, and lunch on weekends.' },
      { label: 'Security', value: 'CCTV cameras on every floor and in common spaces.' },
      { label: 'Washrooms', value: 'Two washrooms and two toilets in each flat.' },
    ],
    rooms: [
      // Sample room: confirm with the client.
      {
        id: 'single',
        name: 'Single Room',
        sharing: 1,
        price: 12500,
        summary: 'A private room for one, with your own bed and storage rack.',
        includes: ['Individual bed', 'Personal storage rack', 'Breakfast and dinner', 'Daily cleaning'],
        photo: photo('/images/rooms/room-bookshelf.webp', 'Private room with a bed and an open shelf'),
      },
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
        photo: photo('/hob-1.webp', 'Shared room with beds and desks', undefined, 1200, 900),
      },
      // Sample rooms: confirm with the client.
      {
        id: 'large-single',
        name: 'Large Single Room',
        sharing: 1,
        price: 14000,
        summary: 'A private room with extra floor space and a window.',
        includes: ['Individual bed', 'Cupboard', 'Breakfast and dinner', 'Daily cleaning'],
        photo: photo('/images/rooms/room-window-fan.webp', 'Bedroom with a window, wooden bed and ceiling fan', undefined, 1400, 1050),
      },
      {
        id: 'large-two',
        name: 'Large Two Sharing',
        sharing: 2,
        price: 10000,
        summary: 'A bigger room for two, with more space between the beds.',
        includes: ['Individual bed', 'Personal storage rack', 'Breakfast and dinner', 'Daily cleaning'],
        photo: photo('/images/facilities/rooms-twin-2.webp', 'Room with two beds and warm lighting'),
      },
      {
        id: 'single-balcony',
        name: 'Single Room with Balcony',
        sharing: 1,
        price: 14500,
        summary: 'A bright private room with a balcony door.',
        includes: ['Individual bed', 'Personal storage rack', 'Breakfast and dinner', 'Daily cleaning'],
        photo: photo('/images/rooms/room-large-bright.webp', 'Large bright room with a bed and balcony door'),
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
      headingLines: ['Rooms for people', 'working in Pune.'],
      paragraphs: [
        'Sai Residency PG is for working professionals and students. Every room has Wi-Fi, and power backup keeps the lights and fans on.',
        'Meals are cooked fresh and the menu changes every day. Tell us about any food preferences when you join.',
      ],
      photos: {
        main: photo('/images/rooms/room-study-desk.webp', 'Study corner with a desk, bookshelf and rug by the window'),
        detail: photo('/images/facilities/mess-breakfast.webp', 'Breakfast plate of poha', 'center 55%', 1000, 1250),
      },
    },
    facts: [
      { label: 'Food', value: 'Breakfast and dinner every day, and lunch on weekends.' },
      { label: 'Wi-Fi and power', value: 'Wi-Fi in every room, with power backup.' },
      { label: 'Visiting', value: 'Any day, between 10 AM and 7 PM.' },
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
        summary: 'A bigger room shared by three, at the lowest rent.',
        includes: ['Separate bed for each', 'Personal storage rack', 'Breakfast and dinner', 'Wi-Fi'],
        photo: photo('/hob-1.webp', 'Shared room with beds and desks', undefined, 1200, 900),
      },
      {
        id: 'single-attached',
        name: 'Single, Attached Bath',
        sharing: 1,
        price: 15000,
        summary: 'A private room with its own washroom.',
        includes: ['Private washroom', 'Work desk and chair', 'Cupboard', 'Breakfast and dinner'],
        photo: photo('/images/rooms/room-bookshelf.webp', 'Private room with a bed and an open shelf'),
      },
      {
        id: 'two-attached',
        name: 'Two Sharing, Attached Bath',
        sharing: 2,
        price: 11000,
        summary: 'A room for two with a washroom you share only with your roommate.',
        includes: ['Private washroom', 'Separate bed for each', 'Personal cupboard', 'Breakfast and dinner'],
        photo: photo('/images/facilities/rooms-twin.webp', 'Room with two single beds'),
      },
      {
        id: 'large-single',
        name: 'Large Single Room',
        sharing: 1,
        price: 14500,
        summary: 'A private room with extra floor space and big windows.',
        includes: ['Bed with mattress', 'Work desk and chair', 'Cupboard', 'Breakfast and dinner'],
        photo: photo('/images/rooms/room-large-bright.webp', 'Large bright room with a bed and balcony door'),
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
