export default function Pill({ children, className = '' }) {
  return (
    <span className={`pill ${className}`}>
      <i />
      {children}
    </span>
  )
}
