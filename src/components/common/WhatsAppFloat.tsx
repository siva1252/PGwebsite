import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { contact, showMissingContactConfig, whatsappQuickContent } from '../../data/contact'
import { getPropertyBySlug } from '../../data/properties'
import { buildQuickMessage, buildWhatsAppUrl } from '../../services/whatsapp'
import './WhatsAppFloat.css'

const PROPERTY_PATH = /^\/properties\/([^/]+)\/?$/

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.2-4.24 9.43-9.46 9.43m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.35 11.35 0 0 0 5.37 1.37h.01c6.26 0 11.36-5.1 11.37-11.36a11.3 11.3 0 0 0-3.34-8.04"
      />
    </svg>
  )
}

export function WhatsAppFloat() {
  const { pathname } = useLocation()
  /** Path the panel was opened on, so navigating elsewhere closes it. */
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const setOpen = (value: boolean) => setOpenPath(value ? pathname : null)
  const rootRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelId = useId()

  const number = contact.whatsappNumber
  const slug = PROPERTY_PATH.exec(pathname)?.[1]
  const property = getPropertyBySlug(slug)
  const subject = property?.published ? property : undefined

  useEffect(() => {
    if (!open) return
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpenPath(null)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenPath(null)
      toggleRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (!number && !showMissingContactConfig) return null

  return (
    <div className="cs-wa" ref={rootRef}>
      {open && (
        <div
          className="cs-wa__panel"
          id={panelId}
          ref={panelRef}
          role="group"
          aria-labelledby={`${panelId}-heading`}
        >
          <p className="cs-wa__heading" id={`${panelId}-heading`}>
            {whatsappQuickContent.heading}
          </p>
          <p className="cs-wa__description">{whatsappQuickContent.description}</p>
          <ul className="cs-wa__options">
            {whatsappQuickContent.options.map((option) => (
              <li key={option.kind}>
                {number ? (
                  <a
                    className="cs-wa__option"
                    href={buildWhatsAppUrl(number, buildQuickMessage(option.kind, subject))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    <span>{option.label}</span>
                    <span className="cs-wa__arrow" aria-hidden="true">
                      ↗
                    </span>
                    <span className="cs-visually-hidden"> (opens WhatsApp in a new tab)</span>
                  </a>
                ) : (
                  <button type="button" className="cs-wa__option" disabled>
                    <span>{option.label}</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
          {number ? (
            <p className="cs-wa__note">{whatsappQuickContent.note}</p>
          ) : (
            <p className="cs-wa__note cs-wa__note--config" role="note">
              Hidden on the live site until <code>VITE_CONTACT_WHATSAPP</code> is configured.
            </p>
          )}
        </div>
      )}
      <button
        ref={toggleRef}
        type="button"
        className="cs-wa__toggle"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? whatsappQuickContent.closeLabel : whatsappQuickContent.toggleLabel}
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
        ) : (
          <WhatsAppIcon />
        )}
      </button>
    </div>
  )
}
