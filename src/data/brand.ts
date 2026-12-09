import { contact } from './contact'

/**
 * Verified brand facts. Phone and email are deployment config (see `contact.ts`):
 * they stay `null` until set, so nothing invented ever reaches the live site.
 */
export const brandConfig = {
  name: 'Shree Lakshmi PG',
  owner: 'Pawan Reddy',
  establishedYear: 2020,
  phone: contact.phone,
  email: contact.email,
} as const
