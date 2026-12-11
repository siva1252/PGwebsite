import {
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type RefObject,
  type SyntheticEvent,
} from 'react'
import { gsap } from '../../../animations/gsap'
import { facilitiesContent } from '../../../content/site'
import type { FacilityCard as Facility } from '../../../data/facilities'
import { lockPageScroll } from '../../../utils/scrollLock'
import { FacilityFeatures } from '../../facilities/FacilityFeatures'
import { FacilityGallery } from '../../facilities/FacilityGallery'
import { MealTimetable } from '../../facilities/MealTimetable'

type FacilityDetailModalProps = {
  facility: Facility | null
  index: number
  total: number
  /** Element that opened the overlay; focus returns there on close. */
  returnFocusRef: RefObject<HTMLElement | null>
  onClose: () => void
}

const pad = (value: number) => String(value).padStart(2, '0')
const prefersMotion = () => window.matchMedia('(prefers-reduced-motion: no-preference)').matches

/**
 * One data-driven overlay for every facility. Built on the native modal
 * `<dialog>`: the browser supplies the focus trap, inert background and
 * Escape handling; this component adds scroll lock, focus return and motion.
 */
export function FacilityDetailModal({
  facility,
  index,
  total,
  returnFocusRef,
  onClose,
}: FacilityDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closing = useRef(false)
  const titleId = useId()
  const descriptionId = useId()
  const isOpen = facility !== null

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const panel = panelRef.current
    if (!isOpen || !dialog || !panel) return

    const trigger = returnFocusRef.current
    const unlock = lockPageScroll()
    closing.current = false

    dialog.showModal()
    panel.scrollTop = 0
    const tween = prefersMotion()
      ? gsap.fromTo(
          panel,
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform' },
        )
      : null

    return () => {
      tween?.kill()
      gsap.set(panel, { clearProps: 'opacity,visibility,transform' })
      if (dialog.open) dialog.close()
      trigger?.focus({ preventScroll: true })
      unlock()
    }
  }, [isOpen, returnFocusRef])

  const requestClose = useCallback(() => {
    const panel = panelRef.current
    if (closing.current) return
    closing.current = true
    if (!panel || !prefersMotion()) {
      onClose()
      return
    }
    gsap.to(panel, { autoAlpha: 0, y: 16, duration: 0.3, ease: 'power2.in', onComplete: onClose })
  }, [onClose])

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault()
    requestClose()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'Escape') return
    event.preventDefault()
    requestClose()
  }

  // Browsers may close a modal dialog without a `cancel` event; keep React state in step.
  const handleNativeClose = () => {
    if (isOpen && !closing.current) {
      closing.current = true
      onClose()
    }
  }

  // The panel fills the dialog box, so a click on the dialog itself is a backdrop click.
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) requestClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="cs-fac-modal"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={handleCancel}
      onKeyDown={handleKeyDown}
      onClose={handleNativeClose}
      onClick={handleClick}
    >
      <div ref={panelRef} className="cs-fac-modal__panel">
        {facility ? (
          <>
            <div className="cs-fac-modal__bar">
              <p className="cs-label cs-fac-modal__eyebrow">
                {facility.name}
                <span className="cs-fac-modal__count">
                  {pad(index + 1)} / {pad(total)}
                </span>
              </p>
              <button type="button" className="cs-fac-modal__close" onClick={requestClose}>
                {facilitiesContent.closeLabel}
                <span className="cs-fac-modal__close-icon" aria-hidden="true" />
              </button>
            </div>

            <div className="cs-fac-modal__body">
              <FacilityGallery
                className="cs-fac-modal__gallery"
                images={facility.images}
              />

              <div className="cs-fac-modal__content">
                {facility.availability ? (
                  <p className="cs-label cs-fac-modal__availability">{facility.availability}</p>
                ) : null}
                <h2 id={titleId} className="cs-fac-modal__title">
                  {facility.title}
                </h2>
                <p id={descriptionId} className="cs-body cs-fac-modal__lead">
                  {facility.fullDescription}
                </p>
                {facility.meals ? (
                  <MealTimetable
                    className="cs-fac-modal__meals"
                    timings={facility.meals.timings}
                    nonVegDays={facility.meals.nonVegDays}
                  />
                ) : null}
                <FacilityFeatures
                  className="cs-fac-modal__features"
                  groups={facility.features}
                  notes={facility.notes}
                />
                <p className="cs-residences__note cs-fac-modal__note">{facilitiesContent.photoNote}</p>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </dialog>
  )
}
