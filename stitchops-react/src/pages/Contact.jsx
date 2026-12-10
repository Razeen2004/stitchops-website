import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Pill from '../components/Pill.jsx'
import Reveal from '../components/Reveal.jsx'
import { ArrowIcon, CheckIcon, ICONS, MailIcon, PhoneIcon, PinIcon, UploadIcon } from '../components/Icons.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { submitQuote } from '../lib/submitQuote.js'
import { QUOTE_GROUPS, QUOTE_SERVICES, SITE } from '../data/site.js'

const STEP_LABELS = ['Service', 'Details', 'Artwork', 'Contact']
const MAX_FILE_MB = 25
const ALLOWED = /\.(png|jpe?g|pdf)$/i

const EMPTY_FORM = { name: '', company: '', country: '', street: '', phone: '', email: '', message: '' }

const CONTACT_CARDS = [
  { Icon: MailIcon, k: 'Email us', v: SITE.email },
  { Icon: PhoneIcon, k: 'Call us', v: SITE.phone },
  { Icon: PinIcon, k: 'Studio', v: SITE.address },
].filter(({ v }) => v)

const PROJECT_CARDS = [
  { Icon: ICONS.dig, k: 'Embroidery digitizing', v: 'From logo to stitch-ready file' },
  { Icon: ICONS.vec, k: 'Vector artwork', v: 'Clean lines at every size' },
  { Icon: ICONS.pat, k: 'Custom patches', v: 'Your identity, made wearable' },
]

function Hero() {
  return (
    <section className="shell">
      <div className="panel panel--sand hero hero--contact">
        <div className="hero__copy">
          <Reveal>
            <Pill>Contact &amp; quote</Pill>
          </Reveal>
          <Reveal as="h1" delay={80} className="hero__title hero__title--about">
            Tell us about your <span className="accent">project</span>.
          </Reveal>
          <Reveal as="p" delay={160} className="hero__lead">
            A logo, a sketch or a fresh idea. Share what you're making, choose your options and tell us what
            matters most. We'll review the details for your quote.
          </Reveal>
        </div>
        <div className="contact-cards">
          {(CONTACT_CARDS.length ? CONTACT_CARDS : PROJECT_CARDS).map(({ Icon, k, v }, i) => (
            <Reveal key={k} delay={140 + i * 100} className="contact-card">
              <span className="contact-card__icon">
                <Icon />
              </span>
              <div>
                <span className="contact-card__k">{k}</span>
                <span className="contact-card__v">{v}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stepper({ step, done }) {
  return (
    <ol className="stepper" aria-label="Progress">
      {STEP_LABELS.map((label, i) => {
        const n = i + 1
        const isDone = done || step > n
        const isNow = !done && step === n
        return (
          <li
            key={label}
            className={`st${isNow ? ' st-now' : ''}${isDone ? ' st-done' : ''}`}
            aria-current={isNow ? 'step' : undefined}
          >
            <span className="st-dot">{isDone ? <CheckIcon size={16} strokeWidth={3} /> : n}</span>
            <span className="st-l">{label}</span>
          </li>
        )
      })}
    </ol>
  )
}

function StepHead({ title, sub, headRef }) {
  return (
    <div className="step__head">
      <h2 tabIndex={-1} ref={headRef}>
        {title}
      </h2>
      <p>{sub}</p>
    </div>
  )
}

export default function Contact() {
  usePageTitle('Contact & get a quote – StitchOps')

  const [step, setStep] = useState(1)
  const [service, setService] = useState('')
  const [sel, setSel] = useState({})
  const [notes, setNotes] = useState('')
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const [form, setForm] = useState(EMPTY_FORM)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const cardRef = useRef(null)
  const headRef = useRef(null)
  const firstRender = useRef(true)

  const cur = QUOTE_SERVICES[service]
  const keys = cur ? cur.keys : []
  const allChosen = keys.length > 0 && keys.every((k) => sel[k])
  const nextDisabled = step === 1 ? !service : step === 2 ? !allChosen : false

  // after the step changes, bring the card back into view and move focus to its heading
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const card = cardRef.current
    if (card) {
      const top = card.getBoundingClientRect().top
      if (top < 80) window.scrollTo({ top: window.scrollY + top - 100, behavior: 'smooth' })
    }
    headRef.current?.focus({ preventScroll: true })
  }, [step, done])

  const pickService = (id) => {
    if (id === service) return
    setService(id)
    setSel({})
  }

  const onFile = (e) => {
    const f = e.target.files?.[0]
    setFileError('')
    if (!f) return
    if (!ALLOWED.test(f.name)) {
      setFileError('Please choose a PNG, JPG or PDF file.')
      e.target.value = ''
      return
    }
    if (f.size > MAX_FILE_MB * 1024 * 1024) {
      setFileError(`That file is over ${MAX_FILE_MB} MB. Please send a smaller one.`)
      e.target.value = ''
      return
    }
    setFile(f)
  }

  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return
    setSending(true)
    setError('')
    try {
      await submitQuote({ service, options: sel, notes, fileName: file?.name, file, contact: form })
      setDone(true)
    } catch {
      setError("Sorry, we couldn't send your request. Please try again.")
    } finally {
      setSending(false)
    }
  }

  const reset = () => {
    setDone(false)
    setStep(1)
    setService('')
    setSel({})
    setNotes('')
    setFile(null)
    setFileError('')
    setForm(EMPTY_FORM)
  }

  const rows = [
    { k: 'Service', v: cur ? cur.name : '—' },
    ...keys.map((k) => ({ k: QUOTE_GROUPS[k].label, v: sel[k] || '—' })),
    { k: 'Artwork', v: file ? file.name : '—' },
  ]

  return (
    <>
      <Hero />

      <section id="quote" className="container quote">
        <Reveal className="quote__card">
          <div ref={cardRef} className="quote__inner">
            <Stepper step={step} done={done} />

            {!done && step === 1 && (
              <div className="step" key="s1">
                <StepHead
                  headRef={headRef}
                  title="Which service do you need?"
                  sub="Choose a service to explore the options for your project."
                />
                <div className="svc-pick">
                  {Object.entries(QUOTE_SERVICES).map(([id, s]) => {
                    const Icon = ICONS[s.icon]
                    return (
                      <button
                        type="button"
                        key={id}
                        className={`svc${service === id ? ' svc-on' : ''}`}
                        aria-pressed={service === id}
                        onClick={() => pickService(id)}
                      >
                        <span className="svc__icon">
                          <Icon />
                        </span>
                        <span className="svc__t">{s.name}</span>
                        <span className="svc__b">{s.blurb}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {!done && step === 2 && (
              <div className="step" key="s2">
                <StepHead headRef={headRef} title={`${cur?.name} details`} sub="Select one option in each group." />
                {keys.map((k) => (
                  <div className="group" key={k} role="group" aria-labelledby={`g-${k}`}>
                    <span className="lbl" id={`g-${k}`}>
                      {QUOTE_GROUPS[k].label} <span className="req">*</span>
                    </span>
                    <div className="chips">
                      {QUOTE_GROUPS[k].options.map((o) => (
                        <button
                          type="button"
                          key={o}
                          className={`chip${sel[k] === o ? ' chip-on' : ''}`}
                          aria-pressed={sel[k] === o}
                          onClick={() => setSel((s) => ({ ...s, [k]: o }))}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <div>
                  <label className="lbl" htmlFor="addinfo">
                    Additional information
                  </label>
                  <textarea
                    className="fld"
                    id="addinfo"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Colors, sizes, deadlines, anything we should know."
                  />
                </div>
              </div>
            )}

            {!done && step === 3 && (
              <div className="step" key="s3">
                <StepHead
                  headRef={headRef}
                  title="Upload your artwork"
                  sub="A logo, sketch or reference image works. You can skip this and send it later."
                />
                <label className="drop">
                  <input type="file" accept=".png,.jpg,.jpeg,.pdf" onChange={onFile} aria-label="Upload artwork" />
                  <span className="drop__icon">
                    <UploadIcon />
                  </span>
                  <span className="drop__t">Choose your artwork</span>
                  <span className="drop__b">Supported formats: PNG, JPG, PDF · up to {MAX_FILE_MB} MB</span>
                  {file && <span className="drop__file">{file.name}</span>}
                </label>
                {fileError && (
                  <p className="form-error" role="alert">
                    {fileError}
                  </p>
                )}
                {file && (
                  <button type="button" className="link-btn" onClick={() => setFile(null)}>
                    Remove file
                  </button>
                )}
              </div>
            )}

            {!done && step < 4 && (
              <div className="step-nav">
                {step > 1 && (
                  <button type="button" className="btn btn-g" onClick={() => setStep((s) => s - 1)}>
                    Back
                  </button>
                )}
                {step === 1 && <span className="step-nav__count">Step 1 of 4</span>}
                <button
                  type="button"
                  className="btn btn-o step-nav__next"
                  disabled={nextDisabled}
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                >
                  Next <ArrowIcon />
                </button>
              </div>
            )}

            {!done && step === 4 && (
              <form className="step" key="s4" onSubmit={submit}>
                <StepHead headRef={headRef} title="Where should we send your quote?" sub="Fields marked with * are required." />
                <div className="fields">
                  <div>
                    <label className="lbl" htmlFor="f-name">Name <span className="req">*</span></label>
                    <input className="fld" id="f-name" type="text" required autoComplete="name" value={form.name} onChange={setField('name')} />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="f-co">Company name</label>
                    <input className="fld" id="f-co" type="text" autoComplete="organization" value={form.company} onChange={setField('company')} />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="f-country">Country / State <span className="req">*</span></label>
                    <input className="fld" id="f-country" type="text" required autoComplete="country-name" value={form.country} onChange={setField('country')} />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="f-street">Street address</label>
                    <input className="fld" id="f-street" type="text" autoComplete="street-address" value={form.street} onChange={setField('street')} />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="f-phone">Phone <span className="req">*</span></label>
                    <input className="fld" id="f-phone" type="tel" required autoComplete="tel" value={form.phone} onChange={setField('phone')} />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="f-email">Email <span className="req">*</span></label>
                    <input className="fld" id="f-email" type="email" required autoComplete="email" value={form.email} onChange={setField('email')} />
                  </div>
                </div>
                <div>
                  <label className="lbl" htmlFor="f-msg">Any message</label>
                  <textarea className="fld" id="f-msg" value={form.message} onChange={setField('message')} placeholder="Tell us anything else about your project." />
                </div>
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                <div className="step-nav">
                  <button type="button" className="btn btn-g" onClick={() => setStep(3)} disabled={sending}>
                    Back
                  </button>
                  <button type="submit" className="btn btn-o step-nav__next" disabled={sending}>
                    {sending ? 'Sending…' : (<>Send my request <ArrowIcon /></>)}
                  </button>
                </div>
              </form>
            )}

            {done && (
              <div className="done" key="done">
                <span className="done__check">
                  <CheckIcon size={34} strokeWidth={2.6} stroke="#111112" />
                </span>
                <h2 tabIndex={-1} ref={headRef}>Request received.</h2>
                <p>Thanks for the details. We'll review your project and get back to you with a quote.</p>
                <div className="btn-row">
                  <button type="button" className="btn btn-k" onClick={reset}>
                    Send another request
                  </button>
                  <Link className="btn btn-g" to="/">
                    Back to home
                  </Link>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={120} as="aside" className="summary" aria-label="Quote summary">
          <div className="summary__head">
            <span>Your request</span>
            <h3>Quote summary</h3>
          </div>
          <dl className="summary__rows">
            {rows.map((r) => (
              <div key={r.k}>
                <dt>{r.k}</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>
          <p className="summary__note">
            Include your deadline and any special requirements in the notes. Your selections help us prepare a quote that fits your project.
          </p>
        </Reveal>
      </section>
    </>
  )
}
