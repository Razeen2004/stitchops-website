// Illustration SVGs lifted from the design. Pattern ids are unique per drawing.

const STAR = '150,20 170,72.5 226,75.3 182.3,110.5 197,164.7 150,134 103,164.7 117.7,110.5 74,75.3 130,72.5'

export function StarStitch({ id, dark = '#D4440B', dot = false, label = 'Star shape filled with orange stitch lines', ...p }) {
  return (
    <svg viewBox="0 0 300 200" role="img" aria-label={label} {...p}>
      <defs>
        <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <rect width="6" height="6" fill="#FF5B1F" />
          <rect y="4" width="6" height="2" fill={dark} />
        </pattern>
      </defs>
      <polygon points={STAR} fill={`url(#${id})`} stroke="#111112" strokeWidth="7" strokeLinejoin="round" />
      <polygon points={STAR} fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 4" strokeLinejoin="round" />
      {dot && (
        <>
          <circle cx="150" cy="100" r="5" fill="#111112" />
          <circle cx="150" cy="100" r="11" fill="none" stroke="#111112" strokeWidth="1.5" />
        </>
      )}
    </svg>
  )
}

export function PatchPair({ label = 'A round patch with a lightning bolt and a rectangular crew patch', ...p }) {
  return (
    <svg viewBox="0 0 300 200" role="img" aria-label={label} {...p}>
      <circle cx="112" cy="102" r="80" fill="#111112" />
      <circle cx="112" cy="102" r="70" fill="none" stroke="#FFF6EA" strokeWidth="1.8" strokeDasharray="5 4" />
      <circle cx="112" cy="102" r="62" fill="#FFF6EA" />
      <polygon points="116,52 90,106 108,106 100,152 136,92 116,92 128,52" fill="#FF5B1F" stroke="#111112" strokeWidth="4" strokeLinejoin="round" />
      <g transform="rotate(-8 225 112)">
        <rect x="170" y="80" width="112" height="64" rx="14" fill="#FFF6EA" stroke="#111112" strokeWidth="5" />
        <rect x="178" y="88" width="96" height="48" rx="8" fill="none" stroke="#111112" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="226" y="121" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontSize="22" fontWeight="700" letterSpacing="1" fill="#111112">
          CREW
        </text>
      </g>
    </svg>
  )
}

export function VectorShape({ label = 'A smooth vector shape with anchor points and handles', ...p }) {
  return (
    <svg viewBox="0 0 300 200" role="img" aria-label={label} {...p}>
      <g stroke="#FF5B1F" strokeWidth="1.3">
        <line x1="60" y1="130" x2="60" y2="50" />
        <line x1="220" y1="60" x2="150" y2="30" />
        <line x1="220" y1="60" x2="270" y2="85" />
        <line x1="180" y1="170" x2="250" y2="160" />
        <line x1="180" y1="170" x2="120" y2="178" />
      </g>
      <path d="M60 130 C60 50 150 30 220 60 C270 85 250 160 180 170 C120 178 60 190 60 130Z" fill="#FF5B1F" fillOpacity=".14" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      <g fill="#FF5B1F">
        <circle cx="60" cy="50" r="4" />
        <circle cx="150" cy="30" r="4" />
        <circle cx="270" cy="85" r="4" />
        <circle cx="250" cy="160" r="4" />
        <circle cx="120" cy="178" r="4" />
      </g>
      <g fill="#111112" stroke="#fff" strokeWidth="2">
        <rect x="54" y="124" width="12" height="12" />
        <rect x="214" y="54" width="12" height="12" />
        <rect x="174" y="164" width="12" height="12" />
      </g>
    </svg>
  )
}

export function HomeHeroArt() {
  return (
    <svg
      className="home-art"
      viewBox="0 0 600 560"
      role="img"
      aria-label="Illustration of an embroidered round patch, an orange name patch, a vector curve with anchor points and an embroidery file preview"
    >
      <defs>
        <pattern id="hStitch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" fill="#FF5B1F" />
          <rect y="3.4" width="5" height="1.6" fill="#D4440B" />
        </pattern>
        <path id="hArcTop" d="M110 290 A140 140 0 0 1 390 290" />
        <path id="hArcBot" d="M100 290 A150 150 0 0 0 400 290" />
      </defs>
      <g className="float float--a">
        <circle cx="250" cy="290" r="190" fill="#111112" />
        <circle cx="250" cy="290" r="177" fill="none" stroke="#FFF6EA" strokeWidth="2" strokeDasharray="6 5" />
        <circle cx="250" cy="290" r="168" fill="#FFF6EA" />
        <circle cx="250" cy="270" r="46" fill="#FF5B1F" />
        <polygon points="150,352 205,262 235,305 275,240 350,352" fill="#111112" />
        <polygon points="205,262 192,285 219,285" fill="#FFF6EA" />
        <polygon points="275,240 260,266 290,266" fill="#FFF6EA" />
        <line x1="150" y1="362" x2="350" y2="362" stroke="#FF5B1F" strokeWidth="3" strokeDasharray="7 6" strokeLinecap="round" />
        <text fontFamily="Bricolage Grotesque, sans-serif" fontSize="22" fontWeight="700" letterSpacing="5" fill="#111112">
          <textPath href="#hArcTop" startOffset="50%" textAnchor="middle">TRAIL RIDERS CLUB</textPath>
        </text>
        <text fontFamily="Bricolage Grotesque, sans-serif" fontSize="17" fontWeight="600" letterSpacing="6" fill="#D4440B">
          <textPath href="#hArcBot" startOffset="50%" textAnchor="middle">EST. 2025</textPath>
        </text>
      </g>
      <g className="float float--b">
        <g transform="rotate(8 455 395)">
          <rect x="340" y="335" width="230" height="120" rx="24" fill="#FF5B1F" stroke="#111112" strokeWidth="7" />
          <rect x="351" y="346" width="208" height="98" rx="15" fill="none" stroke="#111112" strokeWidth="2" strokeDasharray="5 4" />
          <text x="455" y="398" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontSize="34" fontWeight="700" letterSpacing="1" fill="#111112">SHOP CREW</text>
          <text x="455" y="425" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" letterSpacing="5" fill="#111112">NO. 07</text>
        </g>
      </g>
      <g className="float float--c">
        <rect x="380" y="24" width="196" height="176" rx="22" fill="#fff" stroke="#E7E3DC" strokeWidth="1.5" />
        <line x1="404" y1="168" x2="410" y2="78" stroke="#FF5B1F" strokeWidth="1.5" />
        <line x1="548" y1="104" x2="490" y2="60" stroke="#FF5B1F" strokeWidth="1.5" />
        <path d="M404 168 C410 78 490 60 548 104" fill="none" stroke="#111112" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="410" cy="78" r="4.5" fill="#FF5B1F" />
        <circle cx="490" cy="60" r="4.5" fill="#FF5B1F" />
        <rect x="399" y="163" width="10" height="10" fill="#fff" stroke="#111112" strokeWidth="2" />
        <rect x="543" y="99" width="10" height="10" fill="#fff" stroke="#111112" strokeWidth="2" />
        <text x="400" y="190" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="#111112">Vector art</text>
      </g>
      <g className="float float--d">
        <rect x="10" y="440" width="214" height="112" rx="22" fill="#fff" stroke="#E7E3DC" strokeWidth="1.5" />
        <rect x="26" y="458" width="74" height="76" rx="14" fill="url(#hStitch)" stroke="#111112" strokeWidth="4" />
        <text x="114" y="482" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600" fill="#111112">Digitized</text>
        <text x="114" y="501" fontFamily="Inter, sans-serif" fontSize="12" fill="#4A4640">.DST · .PES · .EXP</text>
        <rect x="114" y="510" width="86" height="22" rx="11" fill="#111112" />
        <text x="157" y="525" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600" fill="#fff">Stitch-ready</text>
      </g>
    </svg>
  )
}
