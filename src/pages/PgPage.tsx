import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { usePageAnimation } from '../animations/usePageAnimation'
import { PgAbout } from '../components/pg/PgAbout'
import { PgBooking } from '../components/pg/PgBooking'
import { PgFacilities } from '../components/pg/PgFacilities'
import { MobileActions, PgFooter } from '../components/pg/PgFooter'
import { PgHeader } from '../components/pg/PgHeader'
import { PgHero, type StartBooking } from '../components/pg/PgHero'
import { PgRooms } from '../components/pg/PgRooms'
import { formatRent, getPg, lowestRent, type Pg } from '../data/pgs'
import { usePageMeta } from '../hooks/usePageMeta'
import type { BookingPrefill } from '../services/booking'

/** `/pg/:slug` — one PG on one scrolling page: Home, About, Residences, Facilities, Contact. */
export function PgPage() {
  const { slug } = useParams()
  const pg = getPg(slug)
  // Keyed by slug so switching PG resets the form and selections.
  return pg ? <PgView key={pg.slug} pg={pg} /> : <NotFoundPage />
}

function PgView({ pg }: { pg: Pg }) {
  const scope = useRef<HTMLDivElement>(null)
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null)

  usePageAnimation(scope, pg.slug)
  usePageMeta({
    title: `${pg.name} | PG in ${pg.location}`,
    description: `${pg.name}, ${pg.location}. ${pg.tagline}. Rooms from ${formatRent(lowestRent(pg))} a month. Book a stay or schedule a visit online.`,
  })

  // A shared link such as /pg/x#facilities lands on that section; otherwise start at the top.
  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const startBooking = useCallback<StartBooking>((request) => {
    setPrefill({ ...request, nonce: Date.now() })
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <div ref={scope}>
      <a className="cs-skip" href="#residences">
        Skip to rooms
      </a>
      <PgHeader pg={pg} />
      <main>
        <PgHero pg={pg} onBook={startBooking} />
        <PgAbout pg={pg} />
        <PgRooms pg={pg} onBook={startBooking} />
        <PgFacilities pg={pg} />
        <PgBooking pg={pg} prefill={prefill} />
      </main>
      <PgFooter pg={pg} />
      <MobileActions pg={pg} />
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
