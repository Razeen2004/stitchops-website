import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Reveal from './Reveal.jsx'
import { FOOTER_LINKS, SITE } from '../data/site.js'

export default function Footer() {
  const wordRef = useRef(null)

  // orange spotlight that follows the pointer across the big wordmark
  const onMove = (e) => {
    const el = wordRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <footer className="footer container">
      <Reveal className="footer__top">
        <div className="footer__brand">
          <Logo />
          <p>{SITE.tagline}</p>
        </div>
        <div className="footer__cols">
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div className="footer__col" key={title}>
              <span className="footer__title">{title}</span>
              {links.map((l) => (
                <Link className="flink" to={l.to} key={l.label}>
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </Reveal>

      <div className="footer__word" aria-hidden="true" ref={wordRef} onPointerMove={onMove}>
        <span className="footer__word-base">
          StitchOps<span>.</span>
        </span>
        <span className="footer__word-glow">StitchOps.</span>
      </div>

      <div className="footer__bar">
        <span>© {SITE.year} StitchOps. All rights reserved.</span>
        <span>Vector art · Custom patches · Embroidery digitizing</span>
      </div>
    </footer>
  )
}
