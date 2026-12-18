import { AnimatePresence, m } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Mail, Phone } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent, type InputHTMLAttributes } from 'react'
import { WhatsAppIcon } from '../components/BrandIcons'
import Button from '../components/Button'
import { Container, Eyebrow, Section } from '../components/Layout'
import { Reveal } from '../components/Reveal'
import { EMAIL, FORMSPREE_ENDPOINT, PHONE, isSet, phoneHref, whatsappLink } from '../config'
import { SUBJECTS, useSiteState, type Subject } from '../lib/SiteState'

type Fields = { subject: Subject; name: string; firm: string; city: string; phone: string; email: string; message: string }
type Errors = Partial<Record<Exclude<keyof Fields, 'subject'>, string>>
type Status = 'idle' | 'submitting' | 'success' | 'mailed' | 'error'

const empty: Fields = { subject: 'Product enquiry', name: '', firm: '', city: '', phone: '', email: '', message: '' }

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (f.city.trim().length < 2) e.city = 'Please enter your city.'
  const digits = f.phone.replace(/\D/g, '')
  if (!/^[+\d][\d\s()-]*$/.test(f.phone.trim()) || digits.length < 10 || digits.length > 15)
    e.phone = 'Please enter a valid phone number (10–15 digits).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.message.length > 2000) e.message = 'Please keep your message under 2000 characters.'
  return e
}

export default function Enquiry() {
  const { market, draft, clearDraft } = useSiteState()
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<Exclude<keyof Fields, 'subject'>, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  // Prefill from "Enquire" / "Find a Dealer" buttons elsewhere on the site
  useEffect(() => {
    if (!draft) return
    setFields((f) => ({
      ...f,
      subject: draft.subject ?? f.subject,
      message: draft.message ?? f.message,
      city: draft.city ?? f.city,
    }))
    setStatus((st) => (st === 'success' ? 'idle' : st))
    clearDraft()
  }, [draft, clearDraft])

  const set = (k: Exclude<keyof Fields, 'subject'>) => (value: string) => {
    const next = { ...fields, [k]: value }
    setFields(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k: Exclude<keyof Fields, 'subject'>) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(fields))
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    setTouched({ name: true, firm: true, city: true, phone: true, email: true, message: true })
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const honeypot = (formRef.current?.elements.namedItem('_gotcha') as HTMLInputElement | null)?.value
    if (honeypot) return

    // No form service connected yet → hand the enquiry to the visitor's email app, fully written
    if (!isSet(FORMSPREE_ENDPOINT)) {
      const body = [
        `Subject: ${fields.subject}`,
        `Name: ${fields.name.trim()}`,
        fields.firm.trim() ? `Business / Firm: ${fields.firm.trim()}` : null,
        `City: ${fields.city.trim()}`,
        `Phone: ${fields.phone.trim()}`,
        `Email: ${fields.email.trim()}`,
        `Market: ${market}`,
        '',
        fields.message.trim(),
      ]
        .filter((l): l is string => l !== null)
        .join('\n')
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${fields.subject} — ${fields.name.trim()} (${fields.city.trim()})`)}&body=${encodeURIComponent(body)}`
      setStatus('mailed')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          subject: fields.subject,
          name: fields.name.trim(),
          business: fields.firm.trim(),
          city: fields.city.trim(),
          phone: fields.phone.trim(),
          email: fields.email.trim(),
          message: fields.message.trim(),
          market,
          _subject: `${fields.subject} — ${fields.name.trim()} (${fields.city.trim()})`,
          _replyto: fields.email.trim(),
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('success')
      setFields((f) => ({ ...empty, subject: f.subject }))
      setTouched({})
    } catch {
      setStatus('error')
      setErrorMsg(`Something went wrong sending your enquiry. Please try again, or email ${EMAIL}.`)
    }
  }

  return (
    <Section id="enquiry" labelledBy="enquiry-heading">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <Eyebrow className="text-kiwiBlue">Enquiry</Eyebrow>
            <h2 id="enquiry-heading" className="font-display text-4xl font-light leading-[1.05] tracking-[-0.015em] md:text-6xl">
              Partner With Kiwi.
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink-soft">
              For dealership, distribution, project or product enquiries, share a few details and our team will get back
              to you.
            </p>
            <ul className="mt-10 space-y-4 text-[15px]">
              <li>
                <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-3 hover:text-kiwiBlue">
                  <Mail aria-hidden className="h-5 w-5 text-kiwiBlue" strokeWidth={1.5} /> {EMAIL}
                </a>
              </li>
              {phoneHref() && (
                <li>
                  <a href={phoneHref()} className="inline-flex items-center gap-3 hover:text-kiwiBlue">
                    <Phone aria-hidden className="h-5 w-5 text-kiwiBlue" strokeWidth={1.5} /> {PHONE}
                  </a>
                </li>
              )}
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-kiwiBlue">
                  <WhatsAppIcon className="h-5 w-5 text-kiwiBlue" /> Chat on WhatsApp
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-7">
            <div className="rounded-[28px] bg-white p-6 shadow-[0_1px_2px_rgba(20,20,20,0.04)] sm:p-10">
              <AnimatePresence mode="wait">
                {status === 'success' || status === 'mailed' ? (
                  <m.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[420px] flex-col items-start justify-center"
                    role="status"
                  >
                    <CheckCircle2 aria-hidden className="h-10 w-10 text-kiwiBlue" strokeWidth={1.25} />
                    {status === 'success' ? (
                      <>
                        <h3 className="mt-6 font-display text-3xl font-light">Thank you — we've received your enquiry.</h3>
                        <p className="mt-3 max-w-md text-ink-soft">Our team will be in touch soon.</p>
                      </>
                    ) : (
                      <>
                        <h3 className="mt-6 font-display text-3xl font-light">Your email is ready to send.</h3>
                        <p className="mt-3 max-w-md text-ink-soft">
                          We've opened your email app with your enquiry written out. Press send and it reaches our team. If nothing opened, write to{' '}
                          <a href={`mailto:${EMAIL}`} className="text-kiwiBlue underline">{EMAIL}</a>.
                        </p>
                      </>
                    )}
                    <button type="button" onClick={() => setStatus('idle')} className="mt-8 text-[12px] font-semibold uppercase tracking-[0.16em] text-kiwiBlue hover:underline">
                      Send another enquiry
                    </button>
                  </m.div>
                ) : (
                  <m.form
                    key="form"
                    ref={formRef}
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    aria-describedby="enquiry-consent"
                  >
                    <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label htmlFor="enquiry-subject" className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                          Subject
                        </label>
                        <select
                          id="enquiry-subject"
                          name="subject"
                          value={fields.subject}
                          onChange={(e) => setFields((f) => ({ ...f, subject: e.target.value as Subject }))}
                          className="mt-2 h-12 w-full appearance-none rounded-xl border border-line bg-porcelain bg-[length:16px] bg-[right_1rem_center] bg-no-repeat px-4 text-[15px] text-ink outline-none transition-colors focus:border-kiwiBlue focus:bg-white"
                          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235C5C58' stroke-width='1.75'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}
                        >
                          {SUBJECTS.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      <Field label="Name" name="name" required value={fields.name} onValue={set('name')} onBlur={blur('name')} error={touched.name ? errors.name : undefined} autoComplete="name" />
                      <Field label="Business / Firm" name="firm" value={fields.firm} onValue={set('firm')} onBlur={blur('firm')} autoComplete="organization" />
                      <Field label="City" name="city" required value={fields.city} onValue={set('city')} onBlur={blur('city')} error={touched.city ? errors.city : undefined} autoComplete="address-level2" />
                      <Field label="Phone" name="phone" required type="tel" inputMode="tel" value={fields.phone} onValue={set('phone')} onBlur={blur('phone')} error={touched.phone ? errors.phone : undefined} autoComplete="tel" />
                      <Field label="Email" name="email" required type="email" value={fields.email} onValue={set('email')} onBlur={blur('email')} error={touched.email ? errors.email : undefined} autoComplete="email" className="sm:col-span-2" />
                      <Field label="Message" name="message" textarea value={fields.message} onValue={set('message')} onBlur={blur('message')} error={touched.message ? errors.message : undefined} className="sm:col-span-2" />
                    </div>

                    {/* spam honeypot — hidden from people */}
                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

                    <AnimatePresence>
                      {status === 'error' && (
                        <m.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          role="alert"
                          className="mt-6 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-[14px] text-red-800"
                        >
                          <AlertCircle aria-hidden className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} />
                          {errorMsg}
                        </m.p>
                      )}
                    </AnimatePresence>

                    <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <p id="enquiry-consent" className="max-w-sm text-[12px] leading-relaxed text-ink-soft">
                        By submitting, you agree that Kiwi Sanitaryware may contact you about your enquiry by phone, email
                        or WhatsApp. Sending as: <strong className="font-semibold text-ink">{market}</strong> market.
                      </p>
                      <Button type="submit" icon={status === 'submitting' ? null : undefined} disabled={status === 'submitting'}>
                        {status === 'submitting' ? (
                          <span className="inline-flex items-center gap-2">
                            <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> Sending…
                          </span>
                        ) : (
                          'Send Enquiry'
                        )}
                      </Button>
                    </div>
                  </m.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}

type FieldProps = {
  label: string
  name: Exclude<keyof Fields, 'subject'>
  value: string
  onValue: (v: string) => void
  onBlur: () => void
  error?: string
  required?: boolean
  textarea?: boolean
  className?: string
} & Pick<InputHTMLAttributes<HTMLInputElement>, 'type' | 'autoComplete' | 'inputMode'>

function Field({ label, name, value, onValue, onBlur, error, required, textarea, className = '', ...rest }: FieldProps) {
  const id = useId()
  const errId = `${id}-err`
  const cls = `mt-2 w-full rounded-xl border bg-porcelain px-4 text-[15px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/60 focus:border-kiwiBlue focus:bg-white ${
    error ? 'border-red-600' : 'border-line'
  }`
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
        {label}
        {required ? <span className="text-kiwiBlue"> *</span> : <span className="font-medium normal-case tracking-normal"> (optional)</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          value={value}
          onChange={(e) => onValue(e.target.value)}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          className={`${cls} resize-y py-3`}
          data-lenis-prevent
        />
      ) : (
        <input
          id={id}
          name={name}
          value={value}
          onChange={(e) => onValue(e.target.value)}
          onBlur={onBlur}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          className={`${cls} h-12`}
          {...rest}
        />
      )}
      {error && (
        <p id={errId} className="mt-1.5 text-[13px] text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
