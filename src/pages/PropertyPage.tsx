import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { usePropertyAnimation } from '../animations/usePropertyAnimation'
import { Footer } from '../components/home/footer/Footer'
import { Header } from '../components/layout/Header'
import { PropertyEnquiry } from '../components/property/PropertyEnquiry'
import { PropertyFacilities } from '../components/property/PropertyFacilities'
import { PropertyGallery } from '../components/property/PropertyGallery'
import { PropertyHeroGallery } from '../components/property/PropertyHeroGallery'
import { PropertyIntroduction } from '../components/property/PropertyIntroduction'
import { PropertyLightbox, type LightboxState } from '../components/property/PropertyLightbox'
import { PropertyLocation } from '../components/property/PropertyLocation'
import type { OpenLightbox } from '../components/property/PropertyPhoto'
import { heroContent, propertyPageContent } from '../content/site'
import { getPropertyBySlug, properties, propertyPath, type Property } from '../data/properties'
import { usePageMeta } from '../hooks/usePageMeta'
import '../components/property/Property.css'

const SITE_TITLE = 'Shree Lakshmi PG'
const status = propertyPageContent.status

function PublishedProperty({ property, index }: { property: Property; index: number }) {
  const mainRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)
  usePropertyAnimation(mainRef)

  usePageMeta({
    title: `${property.seo?.title ?? property.name} | ${SITE_TITLE}`,
    description: property.seo?.description,
  })

  const openLightbox = useCallback<OpenLightbox>((images, start, label, trigger) => {
    triggerRef.current = trigger
    setLightbox({ images, index: start, label })
  }, [])
  const navigateLightbox = useCallback(
    (next: number) => setLightbox((current) => (current ? { ...current, index: next } : current)),
    [],
  )
  const closeLightbox = useCallback(() => setLightbox(null), [])

  return (
    <>
      <main ref={mainRef} className="cs-pdp">
        <PropertyHeroGallery property={property} index={index} onOpenImage={openLightbox} />
        <PropertyIntroduction property={property} />
        <PropertyLocation property={property} />
        <PropertyFacilities property={property} onOpenImage={openLightbox} />
        <PropertyGallery property={property} onOpenImage={openLightbox} />
        <PropertyEnquiry property={property} />
      </main>
      <PropertyLightbox
        state={lightbox}
        returnFocusRef={triggerRef}
        onNavigate={navigateLightbox}
        onClose={closeLightbox}
      />
    </>
  )
}

function PropertyStatus({ title, message }: { title: string; message: string }) {
  usePageMeta({ title: `${title} | ${SITE_TITLE}`, noindex: true })

  return (
    <main className="cs-property__main">
      <div className="cs-property__status">
        <h1 className="cs-property__title">{title}</h1>
        <p className="cs-body cs-property__description">{message}</p>
        <div className="cs-property__status-actions">
          <Link className="cs-btn cs-btn--primary" to="/#residences">
            {status.viewAll}
          </Link>
          <Link className="cs-text-link" to={`/${heroContent.enquireCta.href}`}>
            {status.contact}
          </Link>
        </div>
      </div>
    </main>
  )
}

export function PropertyPage() {
  const { slug } = useParams()
  const property = getPropertyBySlug(slug)
  const published = property?.published === true

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [property])

  if (property && slug !== property.slug) return <Navigate replace to={propertyPath(property)} />

  return (
    <div className="cs-shell cs-property" id="top">
      <Header linkPrefix="/" enquireHref={published ? '#enquire' : undefined} />
      {property && published ? (
        <PublishedProperty
          key={property.slug}
          property={property}
          index={properties.indexOf(property)}
        />
      ) : property ? (
        <PropertyStatus title={status.draftTitle} message={status.draftMessage} />
      ) : (
        <PropertyStatus title={status.missingTitle} message={status.missingMessage} />
      )}
      <Footer linkPrefix="/" />
    </div>
  )
}
