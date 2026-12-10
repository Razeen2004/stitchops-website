import { useEffect, useState } from 'react'
import { LogoMark } from './Logo.jsx'

const MIN_MS = 1500 // shortest time the loader stays up

/**
 * Full-screen intro: a thread of stitches "sews" across while the page and
 * fonts load, then the dark curtain lifts. Skipped for reduced-motion users.
 */
export default function Preloader() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [phase, setPhase] = useState(reduced ? 'gone' : 'show') // show → out → gone
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (phase === 'gone') return
    const root = document.documentElement
    root.classList.add('is-loading')

    const start = performance.now()
    let ready = false
    const whenReady = () => {
      ready = true
    }
    const assets = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener('load', r, { once: true })),
    ])
    assets.then(whenReady, whenReady)

    let out
    const tick = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / MIN_MS)
      const eased = 1 - Math.pow(1 - t, 3)
      // creep to 92% by time, jump to 100 only when everything has loaded
      const target = ready && t >= 1 ? 100 : Math.min(92, eased * 92)
      setPct((p) => Math.max(p, Math.round(target)))
      if (ready && t >= 1) {
        clearInterval(tick)
        setPct(100)
        out = setTimeout(() => {
          setPhase('out')
          root.classList.remove('is-loading')
        }, 250)
      }
    }, 30)

    return () => {
      clearInterval(tick)
      clearTimeout(out)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // remove from the DOM once the curtain has finished lifting
  useEffect(() => {
    if (phase !== 'out') return
    const t = setTimeout(() => setPhase('gone'), 1000)
    return () => clearTimeout(t)
  }, [phase])

  if (phase === 'gone') return null

  return (
    <div className={`loader${phase === 'out' ? ' is-out' : ''}`} role="status" aria-live="polite" aria-label="Loading">
      <div className="loader__center">
        <div className="loader__mark">
          <LogoMark />
        </div>
        <div className="loader__word" aria-hidden="true">
          {'StitchOps'.split('').map((c, i) => (
            <span key={i} style={{ '--i': i }}>
              {c}
            </span>
          ))}
          <b>.</b>
        </div>
        <div className="loader__thread" aria-hidden="true">
          <i style={{ width: `${pct}%` }} />
        </div>
        <div className="loader__pct" aria-hidden="true">
          {String(pct).padStart(2, '0')}
          <small>%</small>
        </div>
      </div>
    </div>
  )
}
