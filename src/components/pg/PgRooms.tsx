import { useEffect, useRef, useState } from 'react'
import { formatRent, sharingLabel, type Pg, type Room } from '../../data/pgs'
import type { BookingMode } from '../../services/booking'
import { Icon } from '../Icon'
import { MaskedLine } from '../MaskedLine'
import type { StartBooking } from './PgHero'

export function PgRooms({ pg, onBook }: { pg: Pg; onBook: StartBooking }) {
  const [selected, setSelected] = useState<Room | null>(null)

  return (
    <section id="residences" className="cs-section cs-section--tint" aria-labelledby="rooms-title">
      <div className="cs-container">
        <header className="cs-section-head" data-anim="heading">
          <p className="cs-eyebrow">Residences</p>
          <h2 id="rooms-title" className="cs-heading">
            <MaskedLine>Choose your room</MaskedLine>
          </h2>
          <p className="cs-body">Monthly rent includes breakfast and dinner. Tap a room to see everything included.</p>
        </header>

        <ul className={`cs-rooms cs-rooms--${pg.rooms.length}`} data-anim="cards">
          {pg.rooms.map((room) => (
            <li key={room.id} className="cs-room">
              <div className="cs-room__frame" data-anim-frame>
                <img
                  className="cs-room__photo"
                  src={room.photo.src}
                  alt={room.photo.alt}
                  loading="lazy"
                  style={{ objectPosition: room.photo.position }}
                />
              </div>
              <div className="cs-room__body" data-anim-info>
                <p className="cs-room__sharing">
                  <Icon name="bed" /> {sharingLabel(room.sharing)}
                </p>
                <h3 className="cs-room__name">{room.name}</h3>
                <p className="cs-room__summary">{room.summary}</p>
                <p className="cs-room__price">
                  <strong>{formatRent(room.price)}</strong> <span>/ month</span>
                </p>
                <button
                  type="button"
                  className="cs-btn cs-btn--primary cs-btn--block"
                  onClick={() => setSelected(room)}
                >
                  View details
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <RoomDialog
        pg={pg}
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
  pg,
  room,
  onClose,
  onBook,
}: {
  pg: Pg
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
            <p className="cs-eyebrow">{pg.name}</p>
            <h2 id="room-dialog-title" className="cs-heading cs-heading--sm">
              {room.name}
            </h2>
            <p className="cs-room__price">
              <strong>{formatRent(room.price)}</strong> <span>/ month · {sharingLabel(room.sharing)}</span>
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
