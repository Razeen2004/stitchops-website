import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n))
const SOFT = 3 // how many words are "half filled" at the leading edge

/**
 * Big statement text that fills in word by word while you scroll past it.
 * `lead` ends dark, `tail` ends in the soft grey from the design.
 */
export default function ScrollFill({ lead, tail, as: Tag = 'h2', className = '' }) {
  const ref = useRef(null)
  const words = useMemo(
    () => [
      ...lead.trim().split(/\s+/).map((w) => ({ w, tail: false })),
      ...tail.trim().split(/\s+/).map((w) => ({ w, tail: true })),
    ],
    [lead, tail],
  )

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const spans = Array.from(el.querySelectorAll('.fill__w'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      spans.forEach((s) => s.style.setProperty('--p', '1'))
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const r = el.getBoundingClientRect()
      // 0 when the block's top enters at 85% of the viewport,
      // 1 when its bottom reaches 60% of the viewport (fully black).
      const total = r.height + vh * 0.25
      const p = clamp((vh * 0.85 - r.top) / total)
      const n = spans.length
      const lead = p * (n + SOFT)
      spans.forEach((s, i) => {
        s.style.setProperty('--p', clamp((lead - i) / SOFT).toFixed(3))
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [words])

  useEffect(() => {
    // fonts loading can change the block height, recompute once they're in
    document.fonts?.ready.then(() => window.dispatchEvent(new Event('resize')))
  }, [])

  return (
    <Tag ref={ref} className={`fill ${className}`}>
      {words.map((x, i) => (
        <span key={i} className={`fill__w${x.tail ? ' is-tail' : ''}`}>
          {x.w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
