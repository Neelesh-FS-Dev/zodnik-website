import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { ArrowRightIcon, CheckIcon } from './Icons'
import { site } from '../data/site'

type Fields = {
  name: string
  email: string
  phone: string
  message: string
}

type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = { name: '', email: '', phone: '', message: '' }

const fieldClass =
  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-all duration-300 hover:border-white/20 focus:border-white/40 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(255,255,255,0.10)] focus:outline-none'

function validate(values: Fields): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Please tell us your name.'
  if (!values.email.trim()) {
    errors.email = 'Please add an email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'That email address does not look right.'
  }
  if (!values.message.trim()) errors.message = 'Let us know how we can help.'
  return errors
}

/**
 * There is no backend, so a valid submission opens the visitor's mail client
 * with the message pre-filled and addressed to Zodnik. Swap `handleSubmit` for
 * a POST to a form service later without touching the markup.
 */
export default function ContactForm() {
  const [values, setValues] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.phone ? `Phone: ${values.phone}` : null,
      '',
      values.message,
    ]
      .filter((line) => line !== null)
      .join('\n')

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Website enquiry from ${values.name}`,
    )}&body=${encodeURIComponent(body)}`

    setSent(true)
    setValues(empty)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Name"
          value={values.name}
          error={errors.name}
          onChange={handleChange}
          autoComplete="name"
          placeholder="Your full name"
          required
        />
        <Field
          id="email"
          label="Email"
          type="email"
          value={values.email}
          error={errors.email}
          onChange={handleChange}
          autoComplete="email"
          placeholder="you@company.com"
          required
        />
      </div>

      <Field
        id="phone"
        label="Phone"
        type="tel"
        value={values.phone}
        error={errors.phone}
        onChange={handleChange}
        autoComplete="tel"
        placeholder="+91 00000 00000"
        hint="Optional"
      />

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-300">
          Message <span className="text-white">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us about the role you are hiring for, or the role you are looking for."
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${fieldClass} resize-y`}
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white hover:bg-gray-200 px-6 py-3.5 text-sm font-semibold text-black shadow-lg shadow-white/5 transition-all duration-300 hover:scale-[1.02] hover:shadow-white/10 sm:w-auto"
      >
        Send Message
        <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </button>

      <p aria-live="polite" className="min-h-6">
        {sent && (
          <span className="inline-flex items-center gap-2 text-sm text-white">
            <CheckIcon className="size-4" />
            Thanks — your mail app should be opening with the message ready to send.
          </span>
        )}
      </p>
    </form>
  )
}

type FieldProps = {
  id: keyof Fields
  label: string
  value: string
  error?: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  type?: string
  placeholder?: string
  autoComplete?: string
  required?: boolean
  hint?: string
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = 'text',
  placeholder,
  autoComplete,
  required = false,
  hint,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-300">
        {label}{' '}
        {required ? (
          <span className="text-white">*</span>
        ) : (
          hint && <span className="text-xs font-normal text-gray-500">({hint})</span>
        )}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
