export type EnquiryFields = {
  name: string
  phone: string
  email: string
  propertySlug: string
  message: string
}

export type EnquiryField = keyof EnquiryFields
export type EnquiryErrors = Partial<Record<EnquiryField, string>>

export const ENQUIRY_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  messageMin: 10,
  messageMax: 1000,
  emailMax: 120,
} as const

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Collapses inner whitespace runs and trims the ends. */
export const tidy = (value: string) => value.replace(/\s+/g, ' ').trim()

/**
 * Normalises an Indian mobile number to `+91XXXXXXXXXX`.
 * Accepts spaces, dashes, brackets and an optional `+91`, `91` or `0` prefix.
 * Returns `null` when the result is not a valid 10-digit mobile (starting 6–9).
 */
export function normalizeIndianMobile(raw: string): string | null {
  let digits = raw.replace(/[\s\-().]/g, '')
  if (!/^\+?\d+$/.test(digits)) return null
  digits = digits.replace(/^\+/, '')
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2)
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1)
  return /^[6-9]\d{9}$/.test(digits) ? `+91${digits}` : null
}

export function validateField(field: EnquiryField, values: EnquiryFields): string | undefined {
  switch (field) {
    case 'name': {
      const name = tidy(values.name)
      if (!name) return 'Please enter your full name.'
      if (name.length < ENQUIRY_LIMITS.nameMin) return 'Your name looks too short.'
      if (name.length > ENQUIRY_LIMITS.nameMax)
        return `Please keep your name under ${ENQUIRY_LIMITS.nameMax} characters.`
      return undefined
    }
    case 'phone': {
      if (!values.phone.trim()) return 'Please enter your phone number so we can call you back.'
      return normalizeIndianMobile(values.phone)
        ? undefined
        : 'Enter a 10-digit Indian mobile number, with or without +91.'
    }
    case 'email': {
      const email = values.email.trim()
      if (!email) return undefined
      if (email.length > ENQUIRY_LIMITS.emailMax || !EMAIL_PATTERN.test(email))
        return 'This email address doesn’t look right. Check it, or leave it blank.'
      return undefined
    }
    case 'message': {
      const message = values.message.trim()
      if (!message) return 'Tell us a little about what you’re looking for.'
      if (message.length < ENQUIRY_LIMITS.messageMin)
        return 'Please add a few more details so we can help.'
      if (message.length > ENQUIRY_LIMITS.messageMax)
        return `Please keep your message under ${ENQUIRY_LIMITS.messageMax} characters.`
      return undefined
    }
    case 'propertySlug':
      return undefined
  }
}

export function validateFields(
  values: EnquiryFields,
  fields: readonly EnquiryField[] = ['name', 'phone', 'email', 'propertySlug', 'message'],
): EnquiryErrors {
  const errors: EnquiryErrors = {}
  for (const field of fields) {
    const error = validateField(field, values)
    if (error) errors[field] = error
  }
  return errors
}
