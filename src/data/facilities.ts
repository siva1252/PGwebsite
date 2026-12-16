import { facilityCatalog, type Facility, type FacilityId, type Pg, type Photo } from './pgs'

/**
 * Sorts a PG's facility list (`Pg.facilities`) for the Facilities section:
 * those with a photograph slide past, the rest are a plain list. Nothing here is per-PG.
 *
 * Photographs are TEMPORARY Pexels stock, illustrative only.
 */

const stock = (file: string, alt: string, width: number, height: number, position?: string): Photo => ({
  src: `/images/facilities/${file}.webp`,
  alt: `${alt} (sample photo)`,
  width,
  height,
  position,
})

const foodPhotos: readonly Photo[] = [
  stock('mess-dinner', 'Dinner plate with roti, rice and dal', 1400, 788, '62% center'),
  stock('mess-breakfast', 'Breakfast plate of poha', 1000, 1250, 'center 55%'),
]

/** In display order. A PG shows the ones it lists in `Pg.facilities`. */
const pictured: readonly (Facility & { photo: Photo })[] = [
  { ...facilityCatalog.meals, photo: foodPhotos[0] },
  {
    id: 'hotWater',
    name: 'Washrooms',
    detail: 'Hot water from a geyser in every washroom',
    photo: stock('bath-2', 'Washroom with a wall-mounted shower and basin', 1400, 1128),
  },
  { ...facilityCatalog.laundry, photo: stock('laundry-1', 'Washing machine beside a utility sink', 1400, 934, 'center 85%') },
  { ...facilityCatalog.kitchen, photo: stock('kitchen-1', 'Kitchen with a cooktop and shelves', 1400, 934) },
  { ...facilityCatalog.cleaning, photo: stock('common-cleaning', 'Floor being mopped', 1000, 1500, 'center 75%') },
  { ...facilityCatalog.water, photo: stock('common-water', 'Glass being filled with water', 1400, 1050) },
  { ...facilityCatalog.fridge, photo: stock('common-fridge', 'Open refrigerator in a kitchen', 1400, 1050, '40% center') },
  { ...facilityCatalog.cctv, photo: stock('security-cctv', 'CCTV camera on a ceiling', 1400, 934) },
]

export function pgFacilities(pg: Pg) {
  const withPhoto = pictured
    .filter((item) => pg.facilities.includes(item.id))
    .map((item) =>
      item.id === 'meals'
        ? // Not the food photo the About section already uses.
          { ...item, photo: foodPhotos.find((photo) => photo.src !== pg.about.photos.detail.src) ?? item.photo }
        : item,
    )
  const shown = new Set<FacilityId>(withPhoto.map((item) => item.id))
  return {
    withPhoto,
    others: pg.facilities.filter((id) => !shown.has(id)).map((id) => facilityCatalog[id]),
  }
}
