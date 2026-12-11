import { contactContent } from '../../../content/site'
import { contact } from '../../../data/contact'
import { buildWhatsAppMessage, buildWhatsAppUrl, type WhatsAppDetails } from '../../../services/whatsapp'

type WhatsAppEnquiryProps = {
  /** Validates the form and returns the details to send, or `null` to stop. */
  getDetails: () => WhatsAppDetails | null
  disabled?: boolean
}

export function WhatsAppEnquiry({ getDetails, disabled = false }: WhatsAppEnquiryProps) {
  const number = contact.whatsappNumber
  if (!number) return null

  const handleClick = () => {
    const details = getDetails()
    if (!details) return
    window.open(buildWhatsAppUrl(number, buildWhatsAppMessage(details)), '_blank', 'noopener,noreferrer')
  }

  return (
    <button type="button" className="cs-btn cs-contact-form__whatsapp" onClick={handleClick} disabled={disabled}>
      {contactContent.whatsappLabel}
      <span className="cs-btn__arrow" aria-hidden="true">
        ↗
      </span>
      <span className="cs-visually-hidden"> (opens WhatsApp in a new tab)</span>
    </button>
  )
}
