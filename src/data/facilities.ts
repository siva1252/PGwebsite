import { facilityCatalog, formatRent, sharingLabel, type FacilityId, type MealTiming, type Pg, type Photo, type Weekday } from './pgs'

/**
 * Turns a PG's facility list (`Pg.facilities`) into the picture cards shown in
 * the Facilities section and its detail overlay. Nothing here is per-PG: a card
 * appears only when that PG lists the facility behind it.
 *
 * Photographs are TEMPORARY Pexels stock, illustrative only.
 */

export type FacilityFeatureGroup = {
  heading: string
  items: readonly string[]
  note?: string
}

export type FacilityCard = {
  id: string
  /** Short name used on cards, e.g. "Our Mess". */
  name: string
  /** Editorial heading for the overlay. */
  title: string
  shortDescription: string
  fullDescription: string
  images: readonly Photo[]
  features: readonly FacilityFeatureGroup[]
  meals?: { timings: readonly MealTiming[]; nonVegDays: readonly Weekday[] }
  notes?: readonly string[]
  /** Where the facility is provided, e.g. "In every room". */
  availability?: string
}

const stock = (file: string, alt: string, width: number, height: number, position?: string): Photo => ({
  src: `/images/facilities/${file}.webp`,
  alt: `${alt} (sample photo)`,
  width,
  height,
  position,
})

const images = {
  mess: [
    stock('mess-dining', 'Dining area with long tables', 1400, 1050),
    stock('mess-breakfast', 'Breakfast plate of poha', 1000, 1250, 'center 55%'),
    stock('mess-dinner', 'Dinner plate with roti, rice and dal', 1400, 788),
    stock('mess-serving', 'Steel serving bowls carried on a tray', 1000, 1500, 'center 60%'),
  ],
  rooms: [
    stock('rooms-twin', 'Shared bedroom with two single beds', 1400, 934),
    stock('rooms-storage', 'Open storage shelves with folded clothes', 1000, 1250),
    stock('rooms-twin-2', 'Daylit bedroom with two beds', 1400, 934),
  ],
  kitchen: [
    stock('kitchen-1', 'Compact kitchen with a cooktop and shelves', 1400, 934),
    stock('kitchen-2', 'Bright kitchen with a long counter', 1400, 934),
  ],
  laundry: [
    stock('laundry-1', 'Washing machine beside a utility sink', 1400, 934, 'center 85%'),
    stock('laundry-2', 'Utility room with a washing machine', 1400, 934),
  ],
  bathrooms: [
    stock('bath-1', 'Tiled washroom with a shower and basin', 1400, 1048),
    stock('bath-2', 'Washroom with a wall-mounted shower', 1400, 1128),
  ],
  essentials: [
    stock('common-water', 'Glass being filled with filtered water', 1400, 1050),
    stock('common-fridge', 'Refrigerator in a shared kitchen', 1400, 1050),
    stock('common-cleaning', 'Floor being mopped', 1000, 1500, 'center 70%'),
    stock('security-cctv', 'Ceiling-mounted CCTV camera', 1400, 934),
  ],
}

/** Facilities grouped on the "Everyday Essentials" card, in display order. */
const ESSENTIALS: readonly FacilityId[] = ['wifi', 'water', 'fridge', 'cleaning', 'cctv', 'powerBackup', 'parking']

const catalogLine = (id: FacilityId) => `${facilityCatalog[id].name} — ${facilityCatalog[id].detail.toLowerCase()}`

/** Items every room of the PG includes. */
const sharedIncludes = (pg: Pg) =>
  pg.rooms[0]?.includes.filter((item) => pg.rooms.every((room) => room.includes.includes(item))) ?? []

export function pgFacilities(pg: Pg): readonly FacilityCard[] {
  const has = (id: FacilityId) => pg.facilities.includes(id)
  const cards: FacilityCard[] = []

  if (has('meals')) {
    cards.push({
      id: 'mess',
      name: 'Our Mess',
      title: 'Home-style food, every day.',
      shortDescription: 'Fresh meals with a changing menu, served on a schedule built around everyday life.',
      fullDescription: `Fresh, home-style food cooked at ${pg.name}. ${facilityCatalog.meals.detail}.`,
      images: images.mess,
      features: pg.mealNotes.length ? [{ heading: 'Good to know', items: pg.mealNotes }] : [],
      meals: { timings: pg.meals, nonVegDays: pg.nonVegDays },
      availability: 'Included with every room',
    })
  }

  cards.push({
    id: 'rooms',
    name: 'Comfortable Rooms',
    title: 'Your own space, your everyday comfort.',
    shortDescription: 'Well-kept rooms with your own bed and storage, in the sharing that suits you.',
    fullDescription: `${pg.name} offers ${pg.rooms.map((room) => room.name.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1')} rooms.`,
    images: images.rooms,
    features: [
      {
        heading: 'Room options',
        items: pg.rooms.map((room) => `${room.name} · ${sharingLabel(room.sharing)} · ${formatRent(room.price)} / month`),
      },
      ...(sharedIncludes(pg).length ? [{ heading: 'Every room includes', items: sharedIncludes(pg) }] : []),
    ],
    availability: 'Monthly rent',
  })

  if (has('kitchen')) {
    cards.push({
      id: 'kitchen',
      name: 'Self-Cooking Space',
      title: 'Cook the way you like.',
      shortDescription: 'A dedicated space where residents can prepare their own meals when they prefer to cook.',
      fullDescription: 'A dedicated space where residents can prepare their own meals when they prefer to cook.',
      images: images.kitchen,
      features: [],
      notes: ['Ask us about the cooking space when you enquire.'],
    })
  }

  if (has('laundry')) {
    cards.push({
      id: 'laundry',
      name: 'Laundry',
      title: 'Everyday laundry convenience.',
      shortDescription: 'Washing machines are available for residents.',
      fullDescription: `${facilityCatalog.laundry.name} available — ${facilityCatalog.laundry.detail.toLowerCase()}.`,
      images: images.laundry,
      features: [],
    })
  }

  if (has('hotWater')) {
    cards.push({
      id: 'bathrooms',
      name: 'Bathrooms',
      title: 'Comfort in the everyday essentials.',
      shortDescription: 'Clean washrooms with hot water, looked after every day.',
      fullDescription: `${facilityCatalog.hotWater.detail}, with washrooms cleaned daily.`,
      images: images.bathrooms,
      features: [],
    })
  }

  const essentials = ESSENTIALS.filter(has)
  if (essentials.length || pg.goodToKnow.length) {
    cards.push({
      id: 'essentials',
      name: 'Everyday Essentials',
      title: 'Essentials within easy reach.',
      shortDescription: essentials.length
        ? `${essentials.map((id) => facilityCatalog[id].name).slice(0, 3).join(', ')} and more, taken care of every day.`
        : 'The small things that make everyday living easy.',
      fullDescription: `Everyday conveniences at ${pg.name}, so you can settle in from day one.`,
      images: images.essentials,
      features: [
        ...(essentials.length ? [{ heading: 'Included', items: essentials.map(catalogLine) }] : []),
        ...(pg.goodToKnow.length ? [{ heading: 'Good to know', items: pg.goodToKnow }] : []),
      ],
    })
  }

  return cards
}
