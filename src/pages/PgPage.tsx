import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { ScrollTrigger } from '../animations/gsap'
import { usePageAnimation } from '../animations/usePageAnimation'
import { ScrollArrow } from '../components/common/ScrollArrow'
import { WhatsAppFloat } from '../components/common/WhatsAppFloat'
import { AboutSection } from '../components/home/about/AboutSection'
import { ContactSection } from '../components/home/contact/ContactSection'
import type { RoomRequest } from '../components/home/contact/EnquiryForm'
import { FacilitiesSection } from '../components/home/facilities/FacilitiesSection'
import { Footer } from '../components/home/footer/Footer'
import { Header } from '../components/layout/Header'
import { PgHero, type StartBooking } from '../components/pg/PgHero'
import { PgRooms } from '../components/pg/PgRooms'
import { formatRent, getPg, lowestRent, type Pg } from '../data/pgs'
import { usePageMeta } from '../hooks/usePageMeta'
import { formatDate } from '../services/booking'

/**
 * `/pg/:slug` — one PG on one scrolling page: the photo hero with its booking
 * bar, room prices, then About, Facilities, and Contact with the map and form.
 */
export function PgPage() {
  const { slug } = useParams()
  const pg = getPg(slug)
  // Keyed by slug so switching PG resets the form and every scroll animation.
  return pg ? <PgView key={pg.slug} pg={pg} /> : <NotFoundPage />
}

/** Starts at the top, or at the section a shared link such as `/pg/x#facilities` names. */
function useInitialScroll() {
  const { hash } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (!hash) return
    // After the first layout, so the offset is right.
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
    // Only on arrival; in-page anchor clicks scroll natively.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** The message a booking-bar or room-card request writes into the enquiry form. */
function bookingMessage({ mode, checkIn, checkOut }: Parameters<StartBooking>[0]) {
  if (mode === 'visit') return 'I would like to schedule a visit to see the PG. Please let me know a convenient time.'
  if (checkIn && checkOut)
    return `I would like to stay from ${formatDate(checkIn)} to ${formatDate(checkOut)}. Please confirm availability.`
  if (checkIn) return `I would like to move in on ${formatDate(checkIn)}. Please confirm availability.`
  return 'I would like to book this room. Please confirm availability.'
}

function PgView({ pg }: { pg: Pg }) {
  const classicRef = useRef<HTMLDivElement>(null)
  const [roomRequest, setRoomRequest] = useState<RoomRequest | null>(null)
  useInitialScroll()
  usePageAnimation(classicRef, pg.slug)
  usePageMeta({
    title: `${pg.name} | PG in ${pg.location}`,
    description: `${pg.name}, ${pg.location}. ${pg.tagline}. Rooms from ${formatRent(lowestRent(pg))} a month, with meals and daily cleaning. Send an enquiry online.`,
  })

  const startBooking = useCallback<StartBooking>((request) => {
    setRoomRequest({ roomId: request.roomId, message: bookingMessage(request), nonce: Date.now() })
  }, [])

  // Runs after the room dialog has closed: closing returns focus to the room,
  // which would otherwise cancel this scroll.
  useEffect(() => {
    if (roomRequest) document.getElementById('contact')?.scrollIntoView()
  }, [roomRequest])

  return (
    <div className="cs-shell">
      <Header pg={pg} />
      <main>
        <div ref={classicRef} className="cs-classic">
          <PgHero pg={pg} onBook={startBooking} />
          <PgRooms pg={pg} onBook={startBooking} />
        </div>
        <AboutSection pg={pg} onBook={startBooking} />
        <FacilitiesSection pg={pg} />
        <ContactSection pg={pg} roomRequest={roomRequest} />
      </main>
      <Footer pg={pg} />
      <ScrollArrow />
      <WhatsAppFloat pg={pg} />
    </div>
  )
}

export function NotFoundPage() {
  usePageMeta({ title: 'Page not found', noindex: true })
  return (
    <main className="cs-chooser">
      <div className="cs-chooser__panel">
        <h1 className="cs-chooser__title">Page not found</h1>
        <p className="cs-chooser__lead">This page doesn’t exist. Pick a PG from the list instead.</p>
        <Link className="cs-btn cs-btn--primary" to="/">
          See all PGs
        </Link>
      </div>
    </main>
  )
}
