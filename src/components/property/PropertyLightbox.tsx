import {
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type RefObject,
  type SyntheticEvent,
} from 'react'
import { gsap } from '../../animations/gsap'
import type { PropertyImage } from '../../data/properties'
import { lockPageScroll } from '../../utils/scrollLock'

export type LightboxState = {
  images: readonly PropertyImage[]
  index: number
  /** Names the set, e.g. "Shree Lakshmi PG" or "Our Mess". */
  label: string
}

type PropertyLightboxProps = {
  state: LightboxState | null
  /** Element that opened the lightbox; focus returns there on close. */
  returnFocusRef: RefObject<HTMLElement | null>
  onNavigate: (index: number) => void
  onClose: () => void
}

const SWIPE_THRESHOLD = 48
const pad = (value: number) => String(value).padStart(2, '0')
const prefersMotion = () => window.matchMedia('(prefers-reduced-motion: no-preference)').matches
const caption = (alt: string) => alt.replace(/, temporary stock photography$/i, '')

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 12 20" aria-hidden="true" focusable="false">
      <path
        d={direction === 'left' ? 'M10.5 1.5 2 10l8.5 8.5' : 'M1.5 1.5 10 10l-8.5 8.5'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  )
}

/** One accessible photo viewer for every image set on the property page. */
export function PropertyLightbox({ state, returnFocusRef, onNavigate, onClose }: PropertyLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closing = useRef(false)
  const swipeStart = useRef<number | null>(null)
  const titleId = useId()
  const isOpen = state !== null

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const panel = panelRef.current
    if (!isOpen || !dialog || !panel) return

    const trigger = returnFocusRef.current
    const unlock = lockPageScroll()
    closing.current = false
    dialog.showModal()
    const tween = prefersMotion()
      ? gsap.fromTo(panel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' })
      : null

    return () => {
      tween?.kill()
      gsap.set(panel, { clearProps: 'opacity,visibility' })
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
    gsap.to(panel, { autoAlpha: 0, duration: 0.25, ease: 'power2.in', onComplete: onClose })
  }, [onClose])

  if (!state) {
    return <dialog ref={dialogRef} className="cs-lightbox" aria-labelledby={titleId} />
  }

  const { images, index, label } = state
  const image = images[index]
  const multiple = images.length > 1
  const go = (step: number) => onNavigate((index + step + images.length) % images.length)

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      requestClose()
    } else if (multiple && event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    } else if (multiple && event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
  }

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault()
    requestClose()
  }

  // Browsers may close a modal dialog without a `cancel` event; keep React state in step.
  const handleNativeClose = () => {
    if (!closing.current) {
      closing.current = true
      onClose()
    }
  }

  // Clicks on the dark stage around the photograph close the viewer.
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    const target = event.target as HTMLElement
    if (target === event.currentTarget || target.dataset.lightbox === 'stage') requestClose()
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    swipeStart.current = event.pointerType === 'mouse' ? null : event.clientX
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (swipeStart.current === null || !multiple) return
    const distance = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(distance) >= SWIPE_THRESHOLD) go(distance < 0 ? 1 : -1)
  }

  return (
    <dialog
      ref={dialogRef}
      className="cs-lightbox"
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onKeyDown={handleKeyDown}
      onClose={handleNativeClose}
      onClick={handleClick}
    >
      <div ref={panelRef} className="cs-lightbox__panel">
        <div className="cs-lightbox__bar">
          <p id={titleId} className="cs-lightbox__title">
            {label}
            <span className="cs-lightbox__count">
              {pad(index + 1)} / {pad(images.length)}
            </span>
          </p>
          <button type="button" className="cs-lightbox__close" onClick={requestClose}>
            Close
            <span className="cs-lightbox__close-icon" aria-hidden="true" />
          </button>
        </div>

        <div
          className="cs-lightbox__stage"
          data-lightbox="stage"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            swipeStart.current = null
          }}
        >
          <figure className="cs-lightbox__figure" aria-live="polite">
            <img
              key={image.src}
              className="cs-lightbox__image"
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              decoding="async"
              draggable={false}
            />
            <figcaption className="cs-lightbox__caption">
              {caption(image.alt)}
              {image.temporary ? (
                <span className="cs-lightbox__note">Illustrative photography — not the residence</span>
              ) : null}
            </figcaption>
          </figure>

          {multiple ? (
            <>
              <button
                type="button"
                className="cs-lightbox__nav cs-lightbox__nav--prev"
                onClick={() => go(-1)}
                aria-label="Previous photograph"
              >
                <Chevron direction="left" />
              </button>
              <button
                type="button"
                className="cs-lightbox__nav cs-lightbox__nav--next"
                onClick={() => go(1)}
                aria-label="Next photograph"
              >
                <Chevron direction="right" />
              </button>
            </>
          ) : null}
        </div>
      </div>
    </dialog>
  )
}
