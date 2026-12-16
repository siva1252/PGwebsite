import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { ScrollTrigger } from '../../animations/gsap'
import { roomsContent } from '../../content/site'
import { formatRent, sharingLabel, type Pg, type Room } from '../../data/pgs'
import type { BookingMode } from '../../services/booking'
import { Icon } from '../Icon'
import { MaskedLine } from '../MaskedLine'
import type { StartBooking } from './PgHero'

/** Rooms shown before "Show more rooms". */
const INITIAL_ROOMS = 3

export function PgRooms({ pg, onBook }: { pg: Pg; onBook: StartBooking }) {
  const [selected, setSelected] = useState<Room | null>(null)
  const [expanded, setExpanded] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const toggled = useRef(false)

  const hidden = pg.rooms.length - INITIAL_ROOMS
  const rooms = expanded ? pg.rooms : pg.rooms.slice(0, INITIAL_ROOMS)

  useLayoutEffect(() => {
    if (!toggled.current) return
    // The page got taller or shorter: scroll animations further down must re-measure.
    ScrollTrigger.refresh()
    if (expanded) {
      const firstNew = listRef.current?.children[INITIAL_ROOMS]
      firstNew?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true })
    } else {
      listRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }, [expanded])

  const toggle = () => {
    toggled.current = true
    setExpanded(!expanded)
  }

  return (
    <section id="residences" className="cs-section cs-section--tint" aria-labelledby="rooms-title">
      <div className="cs-container">
        <header className="cs-rooms-head" data-anim="heading">
          <h2 id="rooms-title" className="cs-heading">
            <MaskedLine>{roomsContent.heading}</MaskedLine>
          </h2>
          <p className="cs-rooms-head__intro">{roomsContent.intro}</p>
        </header>

        <ul
          ref={listRef}
          id="rooms-list"
          className="cs-rooms"
          data-anim="cards"
        >
          {rooms.map((room, index) => (
            <li
              key={room.id}
              className={`cs-room${index >= INITIAL_ROOMS ? ' cs-room--extra' : ''}`}
              style={{ '--cs-i': Math.max(0, index - INITIAL_ROOMS) } as CSSProperties}
            >
              <div className="cs-room__frame" data-anim-frame>
                <img
                  className="cs-room__photo"
                  src={room.photo.src}
                  alt={room.photo.alt}
                  width={room.photo.width}
                  height={room.photo.height}
                  loading="lazy"
                  style={{ objectPosition: room.photo.position }}
                />
              </div>
              <div className="cs-room__body" data-anim-info>
                <h3 className="cs-room__name">{room.name}</h3>
                <p className="cs-room__price">
                  <strong>{formatRent(room.price)}</strong> a month
                </p>
                <p className="cs-room__summary">{room.summary}</p>
                <ul className="cs-room__includes" aria-label="What’s included">
                  {room.includes.map((item) => (
                    <li key={item}>
                      <Icon name="check" /> {item}
                    </li>
                  ))}
                </ul>
                <button type="button" className="cs-room__more" onClick={() => setSelected(room)}>
                  <span>
                    {roomsContent.detailsLabel}
                    <span className="cs-visually-hidden">: {room.name}</span>
                  </span>
                  <Icon name="arrow" />
                </button>
              </div>
            </li>
          ))}
          {pg.rooms.length === INITIAL_ROOMS - 1 ? (
            <li className="cs-room-visit">
              <div className="cs-room-visit__body" data-anim-info>
                <h3 className="cs-heading cs-room-visit__heading">{roomsContent.visit.heading}</h3>
                <p>{roomsContent.visit.text}</p>
                <button type="button" className="cs-btn cs-btn--outline" onClick={() => onBook({ mode: 'visit' })}>
                  <Icon name="calendar" />
                  {roomsContent.visit.label}
                </button>
              </div>
            </li>
          ) : null}
        </ul>

        <div className="cs-rooms-foot">
          {hidden > 0 ? (
            <button
              type="button"
              className="cs-btn cs-btn--outline cs-rooms-foot__toggle"
              aria-expanded={expanded}
              aria-controls="rooms-list"
              onClick={toggle}
            >
              <span>
                {expanded ? roomsContent.fewerLabel : roomsContent.moreLabel}
                <span className="cs-visually-hidden"> rooms</span>
              </span>
              <Icon name="chevronDown" />
            </button>
          ) : null}
          <p className="cs-rooms-foot__note">{roomsContent.photoNote}</p>
        </div>
      </div>

      <RoomDialog
        room={selected}
        onClose={() => setSelected(null)}
        onBook={(room, mode) => {
          setSelected(null)
          onBook({ mode, roomId: room.id })
        }}
      />
    </section>
  )
}

function RoomDialog({
  room,
  onClose,
  onBook,
}: {
  room: Room | null
  onClose: () => void
  onBook: (room: Room, mode: BookingMode) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (room && !dialog.open) dialog.showModal()
    if (!room && dialog.open) dialog.close()
  }, [room])

  return (
    <dialog
      ref={ref}
      className="cs-dialog"
      aria-labelledby="room-dialog-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {room && (
        <div className="cs-dialog__inner">
          <button type="button" className="cs-dialog__close" onClick={onClose}>
            <Icon name="close" />
            <span className="cs-visually-hidden">Close</span>
          </button>
          <img className="cs-dialog__photo" src={room.photo.src} alt={room.photo.alt} />
          <div className="cs-dialog__body">
            <h2 id="room-dialog-title" className="cs-heading cs-heading--sm">
              {room.name}
            </h2>
            <p className="cs-room__price">
              <strong>{formatRent(room.price)}</strong> a month · {sharingLabel(room.sharing)}
            </p>
            <p className="cs-body">{room.summary}</p>

            <h3 className="cs-label">What’s included</h3>
            <ul className="cs-checklist">
              {room.includes.map((item) => (
                <li key={item}>
                  <Icon name="check" /> {item}
                </li>
              ))}
            </ul>

            <div className="cs-dialog__actions">
              <button type="button" className="cs-btn cs-btn--primary" onClick={() => onBook(room, 'stay')}>
                Book this room
              </button>
              <button type="button" className="cs-btn cs-btn--outline" onClick={() => onBook(room, 'visit')}>
                Schedule a visit
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
