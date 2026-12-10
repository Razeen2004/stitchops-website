import { Link } from 'react-router-dom'
import Pill from '../components/Pill.jsx'
import Reveal from '../components/Reveal.jsx'
import ScrollFill from '../components/ScrollFill.jsx'
import Accordion from '../components/Accordion.jsx'
import { HomeHeroArt, PatchPair, StarStitch, VectorShape } from '../components/Art.jsx'
import { ArrowIcon, CheckIcon } from '../components/Icons.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { AUDIENCES, FAQS, FORMATS, PROCESS_STEPS, PROJECT_DETAILS } from '../data/site.js'

const TRUST = ['Free quote', 'Three specialist services', 'Made for your project']

function Hero() {
  return (
    <section className="shell">
      <div className="panel panel--sand hero hero--home">
        <div className="hero__copy">
          <Reveal>
            <Pill>Vector art · Custom patches · Digitizing</Pill>
          </Reveal>
          <Reveal as="h1" delay={80} className="hero__title">
            Your artwork. Ready for the next <span className="accent">stitch</span>.
          </Reveal>
          <Reveal as="p" delay={160} className="hero__lead">
            StitchOps turns your logo or sketch into clean vector art, stitch-ready embroidery files and finished
            custom patches. Made for your brand, your team and whatever comes next.
          </Reveal>
          <Reveal delay={240} className="btn-row">
            <Link className="btn btn-o" to="/contact">
              Get a free quote <ArrowIcon />
            </Link>
            <Link className="btn btn-g" to="/#services">
              See our services
            </Link>
          </Reveal>
          <Reveal delay={320} className="trust">
            {TRUST.map((t) => (
              <span key={t}>
                <CheckIcon stroke="#D4440B" />
                {t}
              </span>
            ))}
          </Reveal>
        </div>
        <Reveal delay={200} className="hero__art">
          <HomeHeroArt />
        </Reveal>
      </div>
    </section>
  )
}

function Formats() {
  return (
    <section className="container formats">
      <Reveal as="p" className="formats__label">
        Delivered in the formats your machines and printers run
      </Reveal>
      <div className="formats__chips">
        {FORMATS.map((f, i) => (
          <Reveal as="span" key={f.label} delay={i * 50} className={`fmt${f.accent ? ' fmt--accent' : ''}`}>
            {f.label}
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Statement() {
  return (
    <section className="container statement">
      <Reveal>
        <Pill>What we do</Pill>
      </Reveal>
      <ScrollFill
        lead="We turn ideas into clean vectors, stitch-ready files, and"
        tail="patches that look as good on the jacket as they do on screen."
      />
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="container section">
      <div className="section__head">
        <Reveal className="section__title">
          <Pill>Services</Pill>
          <h2 className="h2">Three crafts. One team that gets the details right.</h2>
        </Reveal>
        <Reveal as="p" delay={120} className="section__aside">
          From the first vector line to the last stitch, everything is prepared to run cleanly on real machines and
          real fabric.
        </Reveal>
      </div>

      <div className="svc-grid">
        <Reveal className="svc-card svc-card--sand" delay={0}>
          <div className="svc-card__art svc-card__art--white">
            <StarStitch id="sStitch" dot />
          </div>
          <div className="svc-card__body">
            <span className="eyebrow">01 · Digitizing</span>
            <h3>Embroidery digitizing</h3>
            <p>
              Your logo translated into stitch paths, with density and direction planned for the fabric, size
              and placement.
            </p>
            <Link className="card-link" to="/contact">
              Request a quote <ArrowIcon />
            </Link>
          </div>
        </Reveal>

        <Reveal className="svc-card svc-card--orange" delay={110}>
          <div className="svc-card__art svc-card__art--peach">
            <PatchPair />
          </div>
          <div className="svc-card__body">
            <span className="eyebrow">02 · Patches</span>
            <h3>Custom patches</h3>
            <p>Give your brand a badge of its own. Custom patches with the shape, finish and backing to suit your gear.</p>
            <Link className="card-link" to="/contact">
              Request a quote <ArrowIcon />
            </Link>
          </div>
        </Reveal>

        <Reveal className="svc-card svc-card--ink" delay={220}>
          <div className="svc-card__art svc-card__art--charcoal">
            <VectorShape />
          </div>
          <div className="svc-card__body">
            <span className="eyebrow">03 · Vectors</span>
            <h3>Vector artwork</h3>
            <p>
              Clean, scalable artwork redrawn from your logo or sketch, ready for print, signage, apparel and
              digital use.
            </p>
            <Link className="card-link" to="/contact">
              Request a quote <ArrowIcon />
            </Link>
          </div>
        </Reveal>

        <Reveal className="band" delay={80}>
          <div className="band__text">
            <span className="band__icon">
              <CheckIcon size={26} stroke="#D4440B" strokeWidth={2.4} />
            </span>
            <div>
              <h3>A good result starts with the right details.</h3>
              <p>Share where your design will go. We'll help you choose the right service and finish.</p>
            </div>
          </div>
          <Link className="btn btn-k" to="/contact">
            Discuss your idea
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="container section">
      <div className="split-head">
        <Reveal>
          <Pill>How it works</Pill>
        </Reveal>
        <Reveal as="h2" delay={100} className="h2">
          From your file to finished thread in four simple steps.
        </Reveal>
      </div>
      <Reveal className="process__ends">
        <span>Order</span>
        <span>Delivery</span>
      </Reveal>
      <Reveal>
        <Accordion
          items={PROCESS_STEPS}
          initial={1}
          renderHead={(s, open) => (
            <>
              <span className="acc__n">{s.n}</span>
              <span className="acc-t acc__t">{s.t}</span>
              <span className="acc__sign acc__sign--ring">{open ? '−' : '+'}</span>
            </>
          )}
          renderBody={(s) => (
            <div className="acc__step">
              <p>{s.b}</p>
              <span className="tag">{s.tag}</span>
            </div>
          )}
        />
      </Reveal>
    </section>
  )
}

function Who() {
  return (
    <section id="who" className="shell">
      <div className="panel panel--ink who">
        <div className="who__head">
          <Reveal as="h2" className="h2 h2--xl">
            Made for teams, brands and makers.
          </Reveal>
          <Reveal as="p" delay={100} className="who__lead">
            From club crests to your next merch collection, give every piece a consistent identity.
          </Reveal>
        </div>
        <div className="who__grid">
          {AUDIENCES.map((a, i) => (
            <Reveal key={a.n} delay={i * 90} className={`who__card${a.accent ? ' who__card--accent' : ''}`}>
              <span className="who__n">{a.n}</span>
              <div>
                <h3>{a.t}</h3>
                <p>{a.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectDetails() {
  return (
    <section className="container section section--top">
      <div className="section__head section__head--end">
        <Reveal className="section__title">
          <Pill>The details matter</Pill>
          <h2 className="h2">Designed for where it goes next.</h2>
        </Reveal>
        <Reveal as="p" delay={120} className="section__aside">
          A logo on a cap needs a different approach from a print on a tote. We start with how you'll use it.
        </Reveal>
      </div>

      <div className="stats">
        {PROJECT_DETAILS.map((s, i) => (
          <Reveal key={s.l} delay={i * 90} className="stat">
            <span className={`stat__v${s.accent ? ' accent' : ''}`}>{s.v}</span>
            <span className="stat__l">{s.l}</span>
          </Reveal>
        ))}
      </div>

    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="container section section--top faq">
      <Reveal className="faq__intro">
        <Pill>FAQ</Pill>
        <h2 className="h2">Questions, answered.</h2>
        <p>Can't find what you need? Tell us about your project and we'll reply with a clear answer and quote.</p>
        <Link className="btn btn-k" to="/contact">
          Talk to us
        </Link>
      </Reveal>
      <Reveal delay={120} className="faq__list">
        <Accordion
          items={FAQS}
          initial={0}
          itemClass="acc--faq"
          renderHead={(f, open) => (
            <>
              <span className="acc-t acc__q">{f.q}</span>
              <span className="acc__sign">{open ? '−' : '+'}</span>
            </>
          )}
          renderBody={(f) => <p className="acc__a">{f.a}</p>}
        />
      </Reveal>
    </section>
  )
}

export function CtaBand({ dark = true, title, lead, children }) {
  return (
    <section className="shell section--top">
      <Reveal className={`panel cta ${dark ? 'panel--ink cta--ink' : 'panel--orange cta--orange'}`}>
        <div className="cta__inner">
          <h2 className="cta__title">{title}</h2>
          <p className="cta__lead">{lead}</p>
          <div className="btn-row btn-row--center">{children}</div>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  usePageTitle('StitchOps – Vector art, custom patches and embroidery digitizing')
  return (
    <>
      <Hero />
      <Formats />
      <Statement />
      <Services />
      <Process />
      <Who />
      <ProjectDetails />
      <Faq />
      <CtaBand
        title={
          <>
            Ready to see your artwork in <span className="accent">thread</span>?
          </>
        }
        lead="Send us your logo, sketch or idea. We'll come back with a free quote and a clear plan."
      >
        <Link className="btn btn-o" to="/contact">
          Get a free quote <ArrowIcon />
        </Link>
        <Link className="btn btn-ghost-light" to="/contact">
          Discuss your idea
        </Link>
      </CtaBand>
    </>
  )
}
