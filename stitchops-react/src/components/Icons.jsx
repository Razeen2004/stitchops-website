const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function ArrowIcon({ size = 16, ...p }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth="2.4" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function CheckIcon({ size = 16, strokeWidth = 2.6, ...p }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth={strokeWidth} {...p}>
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  )
}

export function MailIcon({ size = 22 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth="2.2">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  )
}

export function PhoneIcon({ size = 22 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth="2.2">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  )
}

export function PinIcon({ size = 22 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth="2.2">
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}

export function ChatIcon({ size = 24 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth="2.2">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    </svg>
  )
}

export function ClockIcon({ size = 24 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth="2.2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function UploadIcon({ size = 26 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth="2.2">
      <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
    </svg>
  )
}

export function DigitizeIcon({ size = 24 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth="2.2">
      <path d="M4 19L19 5" strokeDasharray="3 3.4" />
      <circle cx="19" cy="5" r="2" />
    </svg>
  )
}

export function VectorIcon({ size = 24 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth="2.2">
      <path d="M5 18C5 8 15 5 19 9" />
      <rect x="3" y="16" width="4" height="4" />
      <rect x="17" y="7" width="4" height="4" />
    </svg>
  )
}

export function PatchIcon({ size = 24 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth="2.2">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="5" strokeDasharray="2.5 2.5" />
    </svg>
  )
}

export function QuoteMark() {
  return (
    <svg width="44" height="34" viewBox="0 0 44 34" fill="currentColor" aria-hidden="true">
      <path d="M0 34V19C0 8 5 1.5 15 0l2 5.5C12 7 10 10 10 14h8v20H0zm25 0V19C25 8 30 1.5 40 0l2 5.5C37 7 35 10 35 14h8v20H25z" />
    </svg>
  )
}

export const ICONS = {
  chat: ChatIcon,
  clock: ClockIcon,
  check: (p) => <CheckIcon size={24} strokeWidth={2.2} {...p} />,
  dig: DigitizeIcon,
  vec: VectorIcon,
  pat: PatchIcon,
}
