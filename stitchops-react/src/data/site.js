// Shared website copy and service options.
export const SITE = {
  name: 'StitchOps',
  tagline: 'Vector art, custom patches and embroidery digitizing for teams, brands and makers.',
  email: '',
  phone: '',
  address: '',
  year: new Date().getFullYear(),
}

export const NAV = [
  { label: 'Home', to: '/', end: true },
  { label: 'Services', to: '/#services' },
  { label: 'Process', to: '/#process' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const FOOTER_LINKS = {
  Services: [
    { label: 'Embroidery digitizing', to: '/#services' },
    { label: 'Vector artwork', to: '/#services' },
    { label: 'Custom patches', to: '/#services' },
  ],
  Company: [
    { label: 'How it works', to: '/#process' },
    { label: 'Who we serve', to: '/#who' },
    { label: 'FAQ', to: '/#faq' },
    { label: 'About us', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ],
  'Start a project': [
    { label: 'Request a quote', to: '/contact' },
    { label: 'Share your artwork', to: '/contact#quote' },
  ],
}

export const FORMATS = [
  { label: 'DST' },
  { label: 'PES' },
  { label: 'EXP' },
  { label: 'JEF' },
  { label: 'VP3' },
  { label: 'AI', accent: true },
  { label: 'EPS', accent: true },
  { label: 'SVG', accent: true },
  { label: 'PDF', accent: true },
]

export const PROCESS_STEPS = [
  {
    n: '01',
    t: 'Send your artwork',
    b: 'Upload a logo, sketch or reference as a PNG, JPG or PDF. Include your size, placement and deadline so we can understand the job.',
    tag: 'Start with your idea',
  },
  {
    n: '02',
    t: 'Get your quote and proof',
    b: 'We review your requirements and confirm pricing and timing. For patches, review your design proof before production begins.',
    tag: 'Free quote',
  },
  {
    n: '03',
    t: 'We make it',
    b: 'Our team redraws the vector art, digitizes the stitches or produces your patches, checking the details at every step.',
    tag: 'Made to your art',
  },
  {
    n: '04',
    t: 'Receive and refine',
    b: 'Receive your files in the agreed format or your finished patches. Need a change? Share your feedback so we can review the next step.',
    tag: 'Ready for your next step',
  },
]

export const FAQS = [
  {
    q: 'What services do you offer?',
    a: 'Embroidery digitizing, vector artwork and custom patches (embroidered or PVC), all made to your artwork.',
  },
  {
    q: 'What artwork should I send?',
    a: 'A PNG, JPG or PDF is a good starting point. Send the clearest version you have, plus the finished size and intended use. You can also describe your idea if your artwork is not ready.',
  },
  {
    q: 'How long does it take?',
    a: 'Timing depends on the design, service and quantity. Include your deadline in the request so we can confirm a suitable schedule with your quote.',
  },
  {
    q: 'Which file format do I need?',
    a: 'Your embroidery machine or print supplier usually specifies the format. If you are unsure, include the machine model or intended use in your notes and we can help you choose.',
  },
  {
    q: 'How is my project priced?',
    a: 'Pricing depends on artwork complexity, size and service. Patch type, backing and quantity also affect the quote. Share your requirements for a project-specific estimate.',
  },
]

export const AUDIENCES = [
  { n: '01', t: 'Teams & clubs', b: 'Crests, badges and club patches in your exact colors.' },
  { n: '02', t: 'Brands & merch', b: 'Logos digitized cleanly for caps, tees, hoodies and totes.' },
  { n: '03', t: 'Uniforms & workwear', b: 'One consistent left-chest logo across every garment in the order.' },
  { n: '04', t: 'Print & digital', b: 'Scalable vector art for signage, packaging and the web.', accent: true },
]

export const PROJECT_DETAILS = [
  { v: '01', l: 'Artwork that reflects your brand' },
  { v: '02', l: 'Sizing matched to your placement' },
  { v: '03', l: 'Formats suited to your workflow', accent: true },
  { v: '04', l: 'Clear next steps for your project' },
]

export const VALUES = [
  { n: '01', t: 'Quality', b: 'Every file and patch is built to run cleanly on real machines and look right on real fabric.', tone: 'sand' },
  { n: '02', t: 'Attention to detail', b: 'Stitch direction, edges and color breaks decide how finished work feels, so we check them all.', tone: 'ink' },
  { n: '03', t: 'Practical design', b: 'We consider the material, size and placement so your design works beyond the screen.', tone: 'orange' },
  { n: '04', t: 'Clear communication', b: 'We make room for questions and feedback, with project details agreed before work begins.', tone: 'sand' },
]

export const WORKING = [
  { icon: 'chat', t: 'A clear starting point', b: 'Share your artwork, intended use and deadline. We help turn those details into a practical brief.' },
  { icon: 'clock', t: 'Updates along the way', b: 'We keep you posted on progress and involve you throughout, so there are no surprises at the end.' },
  { icon: 'check', t: 'Room for feedback', b: 'Have a question or need an adjustment? Tell us what you need so we can review it together.' },
]

export const QUOTE_GROUPS = {
  complexity: { label: 'Complexity', options: ['Simple (text only)', 'Moderate (text + graphics)', 'Complex (multiple elements)'] },
  turnaround: { label: 'Turnaround', options: ['Normal', 'Fast'] },
  size: { label: 'Size / placement', options: ['Cap front', 'Left chest', 'Center chest', 'Jacket back', 'Sleeve', 'Other'] },
  format: { label: 'File format', options: ['DST', 'PES', 'EXP', 'EMB', 'JEF', 'Other'] },
  qty: { label: 'Quantity', options: ['50', '100', '150', '200', '250', '300', '400', '500'] },
  ptype: { label: 'Patch type', options: ['Embroidery', 'Leather', 'Chenille', 'PVC', 'Woven', 'Sublimation', 'Blank', 'Sequin'] },
  backing: { label: 'Patch backing', options: ['Iron on', 'Heat seal', 'Velcro'] },
  border: { label: 'Patch border', options: ['Satin', 'Merrow'] },
  vformat: { label: 'Delivery format', options: ['AI', 'EPS', 'SVG', 'PDF', 'PNG'] },
}

export const QUOTE_SERVICES = {
  dig: {
    name: 'Embroidery digitizing',
    blurb: 'Stitch-ready files prepared for your design and placement.',
    icon: 'dig',
    keys: ['complexity', 'turnaround', 'size', 'format'],
  },
  vec: {
    name: 'Vector artwork',
    blurb: 'Convert your art into clean, scalable vector files.',
    icon: 'vec',
    keys: ['complexity', 'turnaround', 'vformat'],
  },
  pat: {
    name: 'Custom patches',
    blurb: 'Custom badges for your team, brand or next collection.',
    icon: 'pat',
    keys: ['complexity', 'turnaround', 'size', 'qty', 'ptype', 'backing', 'border'],
  },
}
