import { useId, useState } from 'react'

/**
 * Single-open accordion. `renderHead(item, open)` draws the button content,
 * `renderBody(item)` the panel. Panel height animates with the grid-rows trick.
 */
export default function Accordion({ items, initial = 0, renderHead, renderBody, className = '', itemClass = '' }) {
  const [open, setOpen] = useState(initial)
  const uid = useId()

  return (
    <div className={className}>
      {items.map((item, i) => {
        const isOpen = open === i
        const id = `${uid}-${i}`
        return (
          <div className={`acc ${isOpen ? 'is-open' : ''} ${itemClass}`} key={i}>
            <h3 className="acc__h">
              <button
                type="button"
                className="acc-btn"
                aria-expanded={isOpen}
                aria-controls={`${id}-p`}
                id={`${id}-b`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {renderHead(item, isOpen)}
              </button>
            </h3>
            <div className="acc__panel" id={`${id}-p`} role="region" aria-labelledby={`${id}-b`}>
              <div className="acc__inner">{renderBody(item)}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
