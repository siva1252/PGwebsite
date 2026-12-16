import { useId, useState, type FormEvent } from 'react'
import { formatRent, lowestRent, type Pg } from '../../data/pgs'
import { addDays, todayIso, type BookingPrefill } from '../../services/booking'
import { Icon } from '../Icon'
import { MaskedLine } from '../MaskedLine'

export type StartBooking = (request: Omit<BookingPrefill, 'nonce'>) => void

export function PgHero({ pg, onBook }: { pg: Pg; onBook: StartBooking }) {
  const id = useId()
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [roomId, setRoomId] = useState(pg.rooms[0]?.id ?? '')

  const changeCheckIn = (value: string) => {
    setCheckIn(value)
    if (checkOut && value && checkOut <= value) setCheckOut('')
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onBook({ mode: 'stay', roomId, checkIn, checkOut })
  }

  return (
    <section id="home" className="cs-cover" aria-labelledby={`${id}-title`} data-anim="hero">
      <img
        className="cs-cover__photo"
        src={pg.hero.src}
        alt={pg.hero.alt}
        style={{ objectPosition: pg.hero.position }}
        fetchPriority="high"
        data-anim-photo
      />
      <div className="cs-cover__shade" aria-hidden="true" />

      <div className="cs-cover__content">
        <p className="cs-cover__place" data-anim-item>
          {pg.location}
        </p>
        <h1 id={`${id}-title`} className="cs-cover__title">
          <MaskedLine>{pg.name}</MaskedLine>
        </h1>
        <p className="cs-cover__tagline" data-anim-item>
          {pg.tagline}
        </p>
        <p className="cs-cover__price" data-anim-item>
          Rooms from <strong>{formatRent(lowestRent(pg))}</strong> a month
        </p>
      </div>

      <div className="cs-quickbar-wrap" data-anim-item>
        <form className="cs-quickbar" onSubmit={submit} aria-label="Check room availability">
          <label className="cs-quickbar__field">
            <span className="cs-quickbar__label">Check-in</span>
            <span className="cs-quickbar__date" data-empty={!checkIn}>
              <input
                type="date"
                min={todayIso()}
                value={checkIn}
                onChange={(event) => changeCheckIn(event.target.value)}
              />
            </span>
          </label>
          <label className="cs-quickbar__field">
            <span className="cs-quickbar__label">Check-out</span>
            <span className="cs-quickbar__date" data-empty={!checkOut}>
              <input
                type="date"
                min={checkIn ? addDays(checkIn, 1) : todayIso()}
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
              />
            </span>
          </label>
          <label className="cs-quickbar__field">
            <span className="cs-quickbar__label">Room type</span>
            <span className="cs-quickbar__select">
              <select value={roomId} onChange={(event) => setRoomId(event.target.value)}>
                {pg.rooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name}
                  </option>
                ))}
              </select>
              <Icon name="chevronDown" />
            </span>
          </label>
          <button type="submit" className="cs-btn cs-btn--primary cs-quickbar__submit">
            Check availability
          </button>
        </form>
        <button type="button" className="cs-cover__visit" onClick={() => onBook({ mode: 'visit', roomId })}>
          <span className="cs-cover__visit-lead">Want to see the PG first?</span> <strong>Schedule a visit</strong>
          <Icon name="arrow" />
        </button>
      </div>
    </section>
  )
}
