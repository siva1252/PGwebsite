import { useId, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { contact, contactContent } from '../../../data/contact'
import { getPropertyBySlug, properties } from '../../../data/properties'
import { buildEnquiryPayload, submitEnquiry, type EnquiryResult } from '../../../services/enquiry.service'
import {
  ENQUIRY_LIMITS,
  normalizeIndianMobile,
  tidy,
  validateField,
  validateFields,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryFields,
} from '../../../services/enquiry.validation'
import type { WhatsAppDetails } from '../../../services/whatsapp'
import { WhatsAppEnquiry } from './WhatsAppEnquiry'

type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; firstName: string }
  | { kind: 'error'; reason: Extract<EnquiryResult, { ok: false }>['reason'] }

type EnquiryFormProps = {
  /** Preselects a residence, e.g. on a property detail page. */
  defaultPropertySlug?: string
}

const FIELD_ORDER: readonly EnquiryField[] = ['name', 'phone', 'email', 'propertySlug', 'message']
const WHATSAPP_FIELDS: readonly EnquiryField[] = ['name', 'phone', 'message']

function failureMessage(reason: Extract<Status, { kind: 'error' }>['reason']) {
  const direct = contact.whatsappNumber
    ? 'send it on WhatsApp below'
    : contact.phone
      ? `call us on ${contact.phone}`
      : null

  switch (reason) {
    case 'not-configured':
      return direct
        ? `Online enquiries aren’t connected yet, so this message hasn’t been sent. Your details are still in the form — please ${direct}.`
        : 'Online enquiries aren’t connected yet, so this message hasn’t been sent. Your details are still in the form.'
    case 'rate-limited':
      return 'You’ve sent several enquiries in a short time, so this one hasn’t been sent. Please wait a few minutes and try again — your details are still in the form.'
    case 'timeout':
    case 'network':
      return 'We couldn’t reach our server, so your enquiry hasn’t been sent. Check your connection and try again — your details are still in the form.'
    case 'rejected':
      return direct
        ? `Something went wrong on our side and your enquiry wasn’t sent. Please try again, or ${direct}.`
        : 'Something went wrong on our side and your enquiry wasn’t sent. Please try again in a moment.'
  }
}

export function EnquiryForm({ defaultPropertySlug }: EnquiryFormProps) {
  const uid = useId()
  const id = (field: string) => `${uid}-${field}`

  const propertyOptions = useMemo(
    () =>
      properties
        .filter((property) => property.published)
        .map((property) => ({
          value: property.slug,
          label: property.location ? `${property.name} — ${property.location}` : property.name,
        })),
    [],
  )

  const initialValues: EnquiryFields = {
    name: '',
    phone: '',
    email: '',
    propertySlug: propertyOptions.some((option) => option.value === defaultPropertySlug)
      ? (defaultPropertySlug ?? '')
      : '',
    message: '',
  }

  const [values, setValues] = useState<EnquiryFields>(initialValues)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const inFlight = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)

  const submitting = status.kind === 'submitting'

  const focusFirstInvalid = (found: EnquiryErrors) => {
    const first = FIELD_ORDER.find((field) => found[field])
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const field = event.target.name as EnquiryField
    const next = { ...values, [field]: event.target.value }
    setValues(next)
    if (errors[field]) setErrors((current) => ({ ...current, [field]: validateField(field, next) }))
    if (status.kind === 'success' || status.kind === 'error') setStatus({ kind: 'idle' })
  }

  const handleBlur = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as EnquiryField
    if (!event.target.value.trim()) return
    setErrors((current) => ({ ...current, [field]: validateField(field, values) }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (inFlight.current) return

    const found = validateFields(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      focusFirstInvalid(found)
      return
    }

    inFlight.current = true
    setStatus({ kind: 'submitting' })
    const honeypot = formRef.current?.querySelector<HTMLInputElement>('[name="website"]')?.value ?? ''
    const result = await submitEnquiry(buildEnquiryPayload(values, honeypot))
    inFlight.current = false

    if (result.ok) {
      setStatus({ kind: 'success', firstName: tidy(values.name).split(' ')[0] })
      setValues({ ...initialValues, propertySlug: values.propertySlug })
      setErrors({})
    } else {
      setStatus({ kind: 'error', reason: result.reason })
    }
  }

  const getWhatsAppDetails = (): WhatsAppDetails | null => {
    const found = validateFields(values, WHATSAPP_FIELDS)
    setErrors((current) => {
      const next = { ...current }
      for (const field of WHATSAPP_FIELDS) next[field] = found[field]
      return next
    })
    if (Object.keys(found).length > 0) {
      focusFirstInvalid(found)
      return null
    }
    const selected = getPropertyBySlug(values.propertySlug || undefined)
    return {
      name: tidy(values.name),
      phone: normalizeIndianMobile(values.phone) ?? values.phone.trim(),
      interestedIn: selected?.published ? selected.name : contactContent.generalOption,
      propertyLocation: selected?.published ? selected.location || undefined : undefined,
      message: values.message.trim(),
    }
  }

  const describedBy = (field: EnquiryField, extra?: string) =>
    [errors[field] ? id(`${field}-error`) : null, extra].filter(Boolean).join(' ') || undefined

  const fieldClass = (field: EnquiryField) =>
    `cs-contact-form__field${errors[field] ? ' is-invalid' : ''}`

  const errorText = (field: EnquiryField) =>
    errors[field] ? (
      <p className="cs-contact-form__error" id={id(`${field}-error`)}>
        {errors[field]}
      </p>
    ) : null

  return (
    <form
      ref={formRef}
      className="cs-contact-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
    >
      {/* Spam trap: hidden from people and assistive tech, often filled by bots. */}
      <div className="cs-visually-hidden" aria-hidden="true">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={fieldClass('name')} data-contact="field">
        <label className="cs-contact-form__label" htmlFor={id('name')}>
          Full name
        </label>
        <input
          id={id('name')}
          name="name"
          type="text"
          className="cs-contact-form__control"
          autoComplete="name"
          placeholder="Your full name"
          maxLength={ENQUIRY_LIMITS.nameMax + 20}
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy('name')}
        />
        {errorText('name')}
      </div>

      <div className="cs-contact-form__pair">
        <div className={fieldClass('phone')} data-contact="field">
          <label className="cs-contact-form__label" htmlFor={id('phone')}>
            Phone number
          </label>
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            className="cs-contact-form__control"
            autoComplete="tel"
            placeholder="10-digit mobile"
            maxLength={20}
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy('phone')}
          />
          {errorText('phone')}
        </div>

        <div className={fieldClass('email')} data-contact="field">
          <label className="cs-contact-form__label" htmlFor={id('email')}>
            Email address <span className="cs-contact-form__optional">(optional)</span>
          </label>
          <input
            id={id('email')}
            name="email"
            type="email"
            inputMode="email"
            className="cs-contact-form__control"
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={ENQUIRY_LIMITS.emailMax + 10}
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
          />
          {errorText('email')}
        </div>
      </div>

      <div className={fieldClass('propertySlug')} data-contact="field">
        <label className="cs-contact-form__label" htmlFor={id('propertySlug')}>
          Interested in
        </label>
        <div className="cs-contact-form__select">
          <select
            id={id('propertySlug')}
            name="propertySlug"
            className="cs-contact-form__control"
            value={values.propertySlug}
            onChange={handleChange}
          >
            <option value="">{contactContent.generalOption}</option>
            {propertyOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <svg
            className="cs-contact-form__chevron"
            viewBox="0 0 12 8"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      <div className={fieldClass('message')} data-contact="field">
        <div className="cs-contact-form__label-row">
          <label className="cs-contact-form__label" htmlFor={id('message')}>
            Your message
          </label>
          <span className="cs-contact-form__count" id={id('message-count')}>
            {values.message.trim().length} / {ENQUIRY_LIMITS.messageMax}
          </span>
        </div>
        <textarea
          id={id('message')}
          name="message"
          className="cs-contact-form__control cs-contact-form__textarea"
          rows={4}
          placeholder="Move-in date, room preference, anything you’d like to know"
          maxLength={ENQUIRY_LIMITS.messageMax + 50}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message', id('message-count'))}
        />
        {errorText('message')}
      </div>

      <div className="cs-contact-form__actions" data-contact="field">
        <button type="submit" className="cs-btn cs-contact-form__submit" disabled={submitting}>
          {submitting ? (
            <>
              <span className="cs-contact-form__spinner" aria-hidden="true" />
              {contactContent.submittingLabel}
            </>
          ) : (
            <>
              {contactContent.submitLabel}
              <span className="cs-btn__arrow" aria-hidden="true">
                ↗
              </span>
            </>
          )}
        </button>
        <WhatsAppEnquiry getDetails={getWhatsAppDetails} disabled={submitting} />
      </div>

      <div className="cs-contact-form__status-slot" aria-live="polite" role="status">
        {status.kind === 'success' ? (
          <p className="cs-contact-form__status is-success">
            Thank you, {status.firstName}. Your enquiry has reached us and we’ll be in touch soon.
          </p>
        ) : null}
        {status.kind === 'error' ? (
          <p className="cs-contact-form__status is-error">{failureMessage(status.reason)}</p>
        ) : null}
      </div>
    </form>
  )
}
