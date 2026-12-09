import { contact, contactContent, showMissingContactConfig } from '../../../data/contact'
import { buildWhatsAppMessage, buildWhatsAppUrl, type WhatsAppDetails } from '../../../services/whatsapp'

type WhatsAppEnquiryProps = {
  /** Validates the form and returns the details to send, or `null` to stop. */
  getDetails: () => WhatsAppDetails | null
  disabled?: boolean
}

export function WhatsAppEnquiry({ getDetails, disabled = false }: WhatsAppEnquiryProps) {
  const number = contact.whatsappNumber

  if (!number) {
    if (!showMissingContactConfig) return null
    return (
      <p className="cs-contact-form__config-note" role="note">
        WhatsApp enquiries are hidden until <code>VITE_CONTACT_WHATSAPP</code> is configured.
      </p>
    )
  }

  const handleClick = () => {
    const details = getDetails()
    if (!details) return
    window.open(buildWhatsAppUrl(number, buildWhatsAppMessage(details)), '_blank', 'noopener,noreferrer')
  }

  return (
    <button
      type="button"
      className="cs-btn cs-contact-form__whatsapp"
      onClick={handleClick}
      disabled={disabled}
    >
      {contactContent.whatsappLabel}
      <span className="cs-btn__arrow" aria-hidden="true">
        ↗
      </span>
      <span className="cs-visually-hidden"> (opens WhatsApp in a new tab)</span>
    </button>
  )
}
