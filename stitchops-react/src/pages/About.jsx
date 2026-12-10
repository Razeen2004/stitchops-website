import { Link } from 'react-router-dom'
import Pill from '../components/Pill.jsx'
import Reveal from '../components/Reveal.jsx'
import ScrollFill from '../components/ScrollFill.jsx'
import { PatchPair, StarStitch, VectorShape } from '../components/Art.jsx'
import { ArrowIcon, ICONS } from '../components/Icons.jsx'
import { CtaBand } from './Home.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { VALUES, WORKING } from '../data/site.js'

const SERVICE_LINKS = ['Embroidery digitizing', 'Vector artwork', 'Custom patches']

export default function About() {
  usePageTitle('About StitchOps')
  return (
    <>
      <section className="shell">
        <div className="panel panel--sand hero hero--about">
          <div className="hero__copy">
            <Reveal>
              <Pill>About StitchOps</Pill>
            </Reveal>
            <Reveal as="h1" delay={80} className="hero__title hero__title--about">
              A studio built around <span className="accent">thread</span>, ink and detail.
            </Reveal>
            <Reveal as="p" delay={160} className="hero__lead">
              We help brands, teams and makers turn artwork into something they can use. From a sharper logo
              to a custom patch, every project starts with your idea and its purpose.
            </Reveal>
            <Reveal delay={240} className="btn-row">
              <Link className="btn btn-o" to="/contact">
                Start a project <ArrowIcon />
              </Link>
              <Link className="btn btn-g" to="/#services">
                See our services
              </Link>
            </Reveal>
          </div>

          <div className="hero__art about-tiles">
            <Reveal className="tile tile--white" delay={120}>
              <StarStitch id="aStitch" dark="#E8531A" label="Star filled with orange stitch lines" />
            </Reveal>
            <Reveal className="tile tile--orange" delay={220}>
              <PatchPair label="Round patch and crew patch" />
            </Reveal>
            <Reveal className="tile tile--ink tile--wide" delay={320}>
              <VectorShape label="Vector shape with anchor points" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container statement statement--about">
        <Reveal>
          <Pill>Our mission</Pill>
        </Reveal>
        <ScrollFill
          lead="Make good artwork easier to bring to life,"
          tail="with clean files, considered details and a clear path from idea to finished piece."
        />
      </section>

      <section className="container section">
        <div className="section__head">
          <Reveal className="section__title">
            <Pill>What we care about</Pill>
            <h2 className="h2">Four things we don't compromise on.</h2>
          </Reveal>
        </div>
        <div className="values">
          {VALUES.map((v, i) => (
            <Reveal key={v.n} delay={i * 90} className={`value value--${v.tone}`}>
              <span className="value__n">{v.n}</span>
              <div>
                <h3>{v.t}</h3>
                <p>{v.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell">
        <div className="panel panel--ink story">
          <Reveal className="story__copy">
            <Pill>Our approach</Pill>
            <h2 className="h2">One studio from first sketch to last stitch.</h2>
            <p>StitchOps brings vector artwork, embroidery digitizing and custom patches together. We look at how your design will be used, then work through the details that make it fit: clean outlines, readable lettering and the right finish.</p>
          </Reveal>
          <Reveal delay={120} className="story__list">
            {SERVICE_LINKS.map((s, i) => (
              <Link key={s} to="/#services" className="story__row">
                <span className="story__n">0{i + 1}</span>
                <span className="story__t">{s}</span>
                <ArrowIcon size={22} className="story__arrow" />
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="container section section--top">
        <div className="section__head">
          <Reveal className="section__title">
            <Pill>Working with us</Pill>
            <h2 className="h2">You stay in the loop, start to finish.</h2>
          </Reveal>
        </div>
        <div className="working">
          {WORKING.map((w, i) => {
            const Icon = ICONS[w.icon]
            return (
              <Reveal key={w.t} delay={i * 100} className="work-card">
                <span className="work-card__icon">
                  <Icon />
                </span>
                <h3>{w.t}</h3>
                <p>{w.b}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      <CtaBand
        dark={false}
        title="Have an idea? Let's put it on thread."
        lead="Tell us what you're making and we'll reply with a free quote."
      >
        <Link className="btn btn-k" to="/contact">
          Get a free quote <ArrowIcon />
        </Link>
      </CtaBand>
    </>
  )
}
