import { useEffect, useRef, useState, type FormEvent } from 'react'
import { contact, mapsEmbedUrl, mapsSearchUrl, telHref, whatsappUrl } from '../../data/contact'
import { formatRent, type Pg } from '../../data/pgs'
import {
  addDays,
  formatDate,
  isSlotPast,
  slotLabel,
  stayLength,
  todayIso,
  VISIT_SLOTS,
  type BookingMode,
  type BookingPrefill,
} from '../../services/booking'
import { buildEnquiryPayload, submitEnquiry, type EnquiryResult } from '../../services/enquiry.service'
import { validateField } from '../../services/enquiry.validation'
import { Icon } from '../Icon'
import { MaskedLine } from '../MaskedLine'

type FailReason = Exclude<EnquiryResult, { ok: true }>['reason']
type Status = { state: 'idle' | 'sending' } | { state: 'sent'; text: string } | { state: 'error'; reason: FailReason }
type Field = 'checkIn' | 'checkOut' | 'visitDate' | 'visitTime' | 'name' | 'phone'

const failureText: Record<FailReason, string> = {
  'not-configured': 'Online requests are not switched on yet. Please call or WhatsApp us instead.',
  network: 'We couldn’t reach the server. Check your internet connection and try again.',
  timeout: 'This is taking too long. Please try again in a moment.',
  rejected: 'Something in the form needs checking. Please look at it and try again.',
  'rate-limited': 'Too many requests were sent from here. Please try again a little later.',
}

export function PgBooking({ pg, prefill }: { pg: Pg; prefill: BookingPrefill | null }) {
  const [mode, setMode] = useState<BookingMode>('stay')
  const [roomId, setRoomId] = useState(pg.rooms[0]?.id ?? '')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [visitDate, setVisitDate] = useState('')
  const [visitTime, setVisitTime] = useState<number | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const firstFieldRef = useRef<HTMLInputElement>(null)

  // A new request from the hero bar or a room card fills the form during render.
  const [applied, setApplied] = useState(prefill)
  if (prefill !== applied) {
    setApplied(prefill)
    if (prefill) {
      setMode(prefill.mode)
      if (prefill.roomId) setRoomId(prefill.roomId)
      if (prefill.mode === 'stay') {
        setCheckIn(prefill.checkIn ?? '')
        setCheckOut(prefill.checkOut ?? '')
      }
      setErrors({})
      setStatus({ state: 'idle' })
    }
  }

  useEffect(() => {
    if (prefill) firstFieldRef.current?.focus({ preventScroll: true })
  }, [prefill])

  const room = pg.rooms.find((item) => item.id === roomId)
  const length = checkIn && checkOut ? stayLength(checkIn, checkOut) : null

  const switchMode = (next: BookingMode) => {
    setMode(next)
    setErrors({})
    setStatus({ state: 'idle' })
  }

  const changeCheckIn = (value: string) => {
    setCheckIn(value)
    if (checkOut && value && checkOut <= value) setCheckOut('')
  }

  const changeVisitDate = (value: string) => {
    setVisitDate(value)
    if (visitTime !== null && isSlotPast(value, visitTime)) setVisitTime(null)
  }

  /** The request in plain words: shown as a summary and sent as the message. */
  const describe = () => {
    const roomName = room?.name ?? 'Any room'
    if (mode === 'stay') {
      const out = checkOut ? `${formatDate(checkOut)}${length ? ` (${length})` : ''}` : 'Not decided yet'
      return [
        `Booking request: ${roomName}`,
        `Check-in: ${checkIn ? formatDate(checkIn) : '—'}`,
        `Check-out: ${out}`,
      ]
    }
    return [
      'Site visit request',
      `Visit: ${visitDate ? formatDate(visitDate) : '—'} at ${visitTime !== null ? slotLabel(visitTime) : '—'}`,
      `Interested in: ${roomName}`,
    ]
  }

  const validate = () => {
    const found: Partial<Record<Field, string>> = {}
    const today = todayIso()
    if (mode === 'stay') {
      if (!checkIn) found.checkIn = 'Please choose your check-in date.'
      else if (checkIn < today) found.checkIn = 'Check-in can’t be in the past.'
      if (checkOut && checkIn && checkOut <= checkIn) found.checkOut = 'Check-out must be after check-in.'
    } else {
      if (!visitDate) found.visitDate = 'Please choose a day for your visit.'
      else if (visitDate < today) found.visitDate = 'Please choose today or a later date.'
      if (visitTime === null) found.visitTime = 'Please pick a time.'
    }
    const values = { name, phone, email: '', propertySlug: pg.slug, message: 'x'.repeat(20) }
    const nameError = validateField('name', values)
    const phoneError = validateField('phone', values)
    if (nameError) found.name = nameError
    if (phoneError) found.phone = phoneError
    return found
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return

    const lines = describe()
    const message = [...lines, ...(note.trim() ? ['', note.trim()] : [])].join('\n')
    setStatus({ state: 'sending' })
    const result = await submitEnquiry(
      buildEnquiryPayload(
        { name, phone, email: '', propertySlug: pg.slug, message },
        honeypot,
        `${mode === 'stay' ? 'Booking' : 'Site visit'} · ${room?.name ?? 'Any room'}`,
      ),
    )
    if (!result.ok) {
      setStatus({ state: 'error', reason: result.reason })
      return
    }
    setStatus({
      state: 'sent',
      text:
        mode === 'stay'
          ? `Booking request sent for ${formatDate(checkIn)}. We’ll call you shortly to confirm the room.`
          : `Visit requested for ${formatDate(visitDate)} at ${slotLabel(visitTime!)}. We’ll call you to confirm.`,
    })
    setNote('')
  }

  const whatsappText = () => `Hi, this is ${name.trim() || 'a visitor'} (${pg.name}).\n${describe().join('\n')}`

  const err = (field: Field) =>
    errors[field] ? (
      <span id={`err-${field}`} className="cs-field__error">
        {errors[field]}
      </span>
    ) : null
  const invalid = (field: Field) => ({
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `err-${field}` : undefined,
  })

  return (
    <section id="contact" className="cs-section cs-section--tint" aria-labelledby="contact-title">
      <div className="cs-container">
        <header className="cs-section-head" data-anim="heading">
          <p className="cs-eyebrow">Book &amp; Contact</p>
          <h2 id="contact-title" className="cs-heading">
            <MaskedLine>Book your stay or visit us</MaskedLine>
          </h2>
          <p className="cs-body">Choose your dates, or pick a time to come and see the PG. We’ll call you to confirm.</p>
        </header>

        <div className="cs-contact">
          <form className="cs-form" onSubmit={submit} noValidate data-anim="panel">
            <div className="cs-toggle" role="group" aria-label="What would you like to do?">
              <button type="button" aria-pressed={mode === 'stay'} onClick={() => switchMode('stay')}>
                <Icon name="bed" /> Book a stay
              </button>
              <button type="button" aria-pressed={mode === 'visit'} onClick={() => switchMode('visit')}>
                <Icon name="clock" /> Schedule a visit
              </button>
            </div>

            {mode === 'stay' ? (
              <div className="cs-form__row">
                <label className="cs-field">
                  <span className="cs-field__label">Check-in date</span>
                  <input
                    ref={firstFieldRef}
                    type="date"
                    min={todayIso()}
                    value={checkIn}
                    onChange={(event) => changeCheckIn(event.target.value)}
                    {...invalid('checkIn')}
                  />
                  {err('checkIn')}
                </label>
                <label className="cs-field">
                  <span className="cs-field__label">
                    Check-out date <span className="cs-field__optional">(if you know)</span>
                  </span>
                  <input
                    type="date"
                    min={checkIn ? addDays(checkIn, 1) : todayIso()}
                    value={checkOut}
                    onChange={(event) => setCheckOut(event.target.value)}
                    {...invalid('checkOut')}
                  />
                  {err('checkOut')}
                </label>
              </div>
            ) : (
              <>
                <label className="cs-field">
                  <span className="cs-field__label">Visit date</span>
                  <input
                    ref={firstFieldRef}
                    type="date"
                    min={todayIso()}
                    value={visitDate}
                    onChange={(event) => changeVisitDate(event.target.value)}
                    {...invalid('visitDate')}
                  />
                  {err('visitDate')}
                </label>
                <fieldset className="cs-field cs-slots" {...invalid('visitTime')}>
                  <legend className="cs-field__label">Visit time</legend>
                  <div className="cs-slots__grid">
                    {VISIT_SLOTS.map((hour) => {
                      const past = Boolean(visitDate) && isSlotPast(visitDate, hour)
                      return (
                        <button
                          key={hour}
                          type="button"
                          className="cs-slot"
                          aria-pressed={visitTime === hour}
                          disabled={past}
                          onClick={() => setVisitTime(hour)}
                        >
                          {slotLabel(hour)}
                        </button>
                      )
                    })}
                  </div>
                  {err('visitTime')}
                </fieldset>
              </>
            )}

            <label className="cs-field">
              <span className="cs-field__label">Room type</span>
              <select value={roomId} onChange={(event) => setRoomId(event.target.value)}>
                {pg.rooms.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {formatRent(item.price)}/month
                  </option>
                ))}
              </select>
            </label>

            <div className="cs-form__row">
              <label className="cs-field">
                <span className="cs-field__label">Your name</span>
                <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" {...invalid('name')} />
                {err('name')}
              </label>
              <label className="cs-field">
                <span className="cs-field__label">Mobile number</span>
                <input
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  autoComplete="tel"
                  placeholder="10-digit mobile"
                  {...invalid('phone')}
                />
                {err('phone')}
              </label>
            </div>

            <label className="cs-field">
              <span className="cs-field__label">
                Anything else? <span className="cs-field__optional">(optional)</span>
              </span>
              <textarea rows={2} value={note} onChange={(event) => setNote(event.target.value)} />
            </label>

            <label className="cs-honeypot" aria-hidden="true">
              Website
              <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
            </label>

            {(mode === 'stay' ? checkIn : visitDate && visitTime !== null) && (
              <div className="cs-summary">
                <Icon name="check" />
                <span>
                  {mode === 'stay' ? (
                    <>
                      <strong>{room?.name}</strong> · {formatDate(checkIn)} →{' '}
                      {checkOut ? formatDate(checkOut) : 'open-ended'}
                      {length && <> · {length}</>}
                    </>
                  ) : (
                    <>
                      Visit on <strong>{formatDate(visitDate)}</strong> at <strong>{slotLabel(visitTime!)}</strong>
                    </>
                  )}
                </span>
              </div>
            )}

            <button type="submit" className="cs-btn cs-btn--primary cs-btn--block" disabled={status.state === 'sending'}>
              {status.state === 'sending' ? 'Sending…' : mode === 'stay' ? 'Request booking' : 'Request visit'}
            </button>

            {contact.whatsappNumber && (
              <a
                className="cs-btn cs-btn--outline cs-btn--block"
                href={whatsappUrl(contact.whatsappNumber, whatsappText())}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" /> Send on WhatsApp instead
              </a>
            )}

            <p className="cs-form__status" role="status">
              {status.state === 'sent' && (
                <span className="cs-form__ok">
                  <Icon name="check" /> {status.text}
                </span>
              )}
              {status.state === 'error' && <span className="cs-form__error">{failureText[status.reason]}</span>}
            </p>
          </form>

          <div className="cs-contact__info" data-anim="stagger">
            {contact.phone && (
              <a className="cs-contact-row" href={telHref(contact.phone)}>
                <span className="cs-contact-row__icon"><Icon name="phone" /></span>
                <span>
                  <span className="cs-contact-row__label">Call us</span>
                  <span className="cs-contact-row__value">{contact.phone}</span>
                </span>
              </a>
            )}
            {contact.whatsappNumber && (
              <a
                className="cs-contact-row"
                href={whatsappUrl(contact.whatsappNumber, `Hi, I would like to know more about ${pg.name}.`)}
                target="_blank"
                rel="noreferrer"
              >
                <span className="cs-contact-row__icon"><Icon name="whatsapp" /></span>
                <span>
                  <span className="cs-contact-row__label">WhatsApp</span>
                  <span className="cs-contact-row__value">Chat with us</span>
                </span>
              </a>
            )}
            {contact.email && (
              <a className="cs-contact-row" href={`mailto:${contact.email}`}>
                <span className="cs-contact-row__icon"><Icon name="mail" /></span>
                <span>
                  <span className="cs-contact-row__label">Email</span>
                  <span className="cs-contact-row__value">{contact.email}</span>
                </span>
              </a>
            )}
            <a className="cs-contact-row" href={mapsSearchUrl(pg.mapsQuery)} target="_blank" rel="noreferrer">
              <span className="cs-contact-row__icon"><Icon name="pin" /></span>
              <span>
                <span className="cs-contact-row__label">Address · Get directions</span>
                <span className="cs-contact-row__value">{pg.address}</span>
              </span>
            </a>
            <div className="cs-contact-row cs-contact-row--static">
              <span className="cs-contact-row__icon"><Icon name="clock" /></span>
              <span>
                <span className="cs-contact-row__label">Visiting hours</span>
                <span className="cs-contact-row__value">Every day, 10 AM – 7 PM</span>
              </span>
            </div>
            <iframe
              className="cs-map"
              title={`Map showing ${pg.address}`}
              src={mapsEmbedUrl(pg.mapsQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
