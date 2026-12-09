import type { IncomingMessage, ServerResponse } from 'node:http'
import nodemailer from 'nodemailer'
import {
  ENQUIRY_LIMITS,
  normalizeIndianMobile,
  tidy,
  validateFields,
  type EnquiryFields,
} from '../src/services/enquiry.validation.ts'

/**
 * POST /api/enquiry — validates an enquiry with the same rules as the form and
 * emails it to the owner through Gmail (Nodemailer). Used by the Vite dev
 * server and by `server/index.ts` in production. Credentials stay server-side.
 */

export type MailConfig = {
  /** Gmail address that sends the email. */
  user?: string
  /** Gmail app password (spaces are ignored). */
  pass?: string
  /** Inbox that receives enquiries; defaults to `user`. */
  to?: string
}

const MAX_BODY_BYTES = 16 * 1024
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 5
const LABEL_MAX = 120

type Reply = { status: number; body: Record<string, unknown> }

const reply = (res: ServerResponse, { status, body }: Reply) => {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)

const asText = (value: unknown, max: number) =>
  typeof value === 'string' ? value.slice(0, max) : ''

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks: Buffer[] = []
    req.on('data', (chunk: Buffer) => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        reject(new Error('too-large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function clientIp(req: IncomingMessage) {
  const forwarded = req.headers['x-forwarded-for']
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim()
  return first || req.socket.remoteAddress || 'unknown'
}

export function createEnquiryHandler(config: MailConfig) {
  const user = config.user?.trim()
  const pass = config.pass?.replace(/\s+/g, '')
  const to = config.to?.trim() || user
  const transporter =
    user && pass ? nodemailer.createTransport({ service: 'gmail', auth: { user, pass } }) : null
  const recent = new Map<string, number[]>()

  const isRateLimited = (ip: string) => {
    const now = Date.now()
    const hits = (recent.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS)
    if (hits.length >= RATE_MAX) {
      recent.set(ip, hits)
      return true
    }
    hits.push(now)
    recent.set(ip, hits)
    if (recent.size > 5000) recent.clear()
    return false
  }

  return async function handleEnquiry(req: IncomingMessage, res: ServerResponse) {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return reply(res, { status: 405, body: { message: 'Method not allowed.' } })
    }
    if (!transporter || !to) {
      return reply(res, { status: 503, body: { message: 'Enquiry email is not configured.' } })
    }
    if (!req.headers['content-type']?.includes('application/json')) {
      return reply(res, { status: 415, body: { message: 'Send the enquiry as JSON.' } })
    }

    let data: Record<string, unknown>
    try {
      const parsed: unknown = JSON.parse(await readBody(req))
      if (!parsed || typeof parsed !== 'object') throw new Error('not-object')
      data = parsed as Record<string, unknown>
    } catch (error) {
      const tooLarge = error instanceof Error && error.message === 'too-large'
      return reply(res, {
        status: tooLarge ? 413 : 400,
        body: { message: tooLarge ? 'Enquiry is too large.' : 'Invalid enquiry.' },
      })
    }

    // Hidden form field that people never fill in; bots usually do.
    if (asText(data.website, 200).trim()) return reply(res, { status: 200, body: { ok: true } })

    if (isRateLimited(clientIp(req))) {
      return reply(res, { status: 429, body: { message: 'Too many enquiries. Please try again later.' } })
    }

    const fields: EnquiryFields = {
      name: asText(data.name, ENQUIRY_LIMITS.nameMax + 20),
      phone: asText(data.phone, 40),
      email: asText(data.email, ENQUIRY_LIMITS.emailMax + 20),
      propertySlug: asText(data.propertySlug, LABEL_MAX),
      message: asText(data.message, ENQUIRY_LIMITS.messageMax + 20),
    }
    const errors = validateFields(fields)
    if (Object.keys(errors).length > 0) {
      return reply(res, { status: 422, body: { message: 'Please check the form.', errors } })
    }

    const name = tidy(fields.name)
    const phone = normalizeIndianMobile(fields.phone) ?? fields.phone.trim()
    const email = fields.email.trim()
    const residence = tidy(asText(data.propertyName, LABEL_MAX)) || 'General enquiry'
    const message = fields.message.trim()
    const rows: [string, string][] = [
      ['Name', name],
      ['Phone', phone],
      ['Email', email || 'Not provided'],
      ['Interested in', residence],
    ]

    try {
      await transporter.sendMail({
        from: { name: 'Shree Lakshmi PG Website', address: user! },
        to,
        ...(email ? { replyTo: { name, address: email } } : {}),
        subject: `New enquiry: ${residence} · ${name}`,
        text: [
          'New enquiry from the Shree Lakshmi PG website',
          '',
          ...rows.map(([label, value]) => `${label}: ${value}`),
          '',
          'Message:',
          message,
        ].join('\n'),
        html: `
          <div style="font-family:Arial,Helvetica,sans-serif;color:#292820;line-height:1.55">
            <h2 style="font-weight:normal;margin:0 0 16px">New enquiry from the website</h2>
            <table cellpadding="6" style="border-collapse:collapse">
              ${rows
                .map(
                  ([label, value]) =>
                    `<tr><td style="color:#82796d">${label}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`,
                )
                .join('')}
            </table>
            <p style="margin:20px 0 6px;color:#82796d">Message</p>
            <p style="margin:0;white-space:pre-wrap">${escapeHtml(message)}</p>
          </div>`,
      })
      return reply(res, { status: 200, body: { ok: true } })
    } catch (error) {
      console.error('[enquiry] email failed:', error instanceof Error ? error.message : error)
      return reply(res, { status: 502, body: { message: 'Could not send the enquiry.' } })
    }
  }
}
