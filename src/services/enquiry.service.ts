import { contact } from '../data/contact'
import { getPropertyBySlug } from '../data/properties'
import { normalizeIndianMobile, tidy, type EnquiryFields } from './enquiry.validation'

/**
 * Enquiry submission boundary. Components call `submitEnquiry` and never talk
 * to the network directly.
 *
 * Backend: `server/enquiry.ts` (Nodemailer → Gmail), served at `/api/enquiry`
 * by the Vite dev server and by `npm start` in production.
 *   POST application/json EnquiryPayload
 *   200 sent · 422 invalid · 429 too many · 503 mail not configured · 502 send failed
 */

export type EnquiryPayload = {
  name: string
  phone: string
  email?: string
  propertySlug?: string
  /** Display name for the email; the server never trusts it for anything else. */
  propertyName?: string
  message: string
  enquiryType: 'GENERAL'
  /** Honeypot: always empty for people. */
  website?: string
}

export type EnquiryResult =
  | { ok: true }
  | { ok: false; reason: 'not-configured' | 'network' | 'rejected' | 'timeout' | 'rate-limited' }

const TIMEOUT_MS = 20_000

/** Builds the normalised payload. Call only with values that passed validation. */
export function buildEnquiryPayload(values: EnquiryFields, honeypot = ''): EnquiryPayload {
  const email = values.email.trim()
  const property = values.propertySlug ? getPropertyBySlug(values.propertySlug) : undefined
  return {
    name: tidy(values.name),
    phone: normalizeIndianMobile(values.phone) ?? values.phone.trim(),
    ...(email ? { email } : {}),
    ...(property
      ? {
          propertySlug: property.slug,
          propertyName: property.location ? `${property.name}, ${property.location}` : property.name,
        }
      : {}),
    message: values.message.trim(),
    enquiryType: 'GENERAL',
    ...(honeypot ? { website: honeypot } : {}),
  }
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  const endpoint = contact.enquiryEndpoint

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    if (response.ok) return { ok: true }
    if (response.status === 429) return { ok: false, reason: 'rate-limited' }
    if (response.status === 503 || response.status === 404) return { ok: false, reason: 'not-configured' }
    return { ok: false, reason: 'rejected' }
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === 'AbortError'
    return { ok: false, reason: aborted ? 'timeout' : 'network' }
  } finally {
    window.clearTimeout(timer)
  }
}
