import { Link } from 'react-router-dom'

export function LogoMark() {
  return (
    <span className="logo__mark">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 18 L20 6" stroke="#111112" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="3.2 4.2" />
        <circle cx="19" cy="7" r="2.2" fill="#111112" />
      </svg>
    </span>
  )
}

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="StitchOps home">
      <LogoMark />
      <span className="logo__text">StitchOps</span>
    </Link>
  )
}
