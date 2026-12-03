import stairs from '../assets/work/led-stairs.jpg'
import waterfall from '../assets/work/waterfall-wall.jpg'
import mirror from '../assets/work/led-mirror.jpg'
import fence from '../assets/work/fence-lights.jpg'
import shower from '../assets/work/shower.jpg'
import bunkBed from '../assets/work/bunk-bed.jpg'
import chandelier from '../assets/work/chandelier.jpg'
import floor from '../assets/work/laminate-floor.jpg'

export const contact = {
  phone: '087 737 4502',
  phoneIntl: '+353 87 737 4502',
  tel: 'tel:+353877374502',
  email: 'info@fixrighthandyman.ie',
  whatsapp:
    'https://wa.me/353877374502?text=Hi+there%21+I+need+a+handyman+for+%28task%29.+Are+you+available%3F',
  whatsappPlain: 'https://wa.me/353877374502',
  whatsappNumber: '353877374502',
  facebook: 'https://www.facebook.com/profile.php?id=61579908367627',
  instagram: 'https://www.instagram.com/fixright_handyman_service/',
}

export const navLinks = [
  { href: '#services', label: 'SERVICES' },
  { href: '#work', label: 'OUR WORK' },
  { href: '#process', label: 'HOW IT WORKS' },
  { href: '#about', label: 'ABOUT ME' },
  { href: '#reviews', label: 'REVIEWS' },
  { href: '#faq', label: 'FAQ' },
]

export const heroChecks = ['DETAILED QUOTE UPFRONT', 'FULLY INSURED', 'EVENING & SATURDAY SLOTS']

export const serviceOptions = [
  'General repairs & assembly',
  'Basic plumbing',
  'Basic electrical',
  'Painting & decorating',
  'Garden & outdoor',
  'Carpentry & fixes',
  'Something else',
]

export const stats = [
  { value: '5+', suffix: 'YEARS', label: 'REPAIRS & HOME IMPROVEMENTS' },
  { value: 'D1', dash: true, after: 'D24', label: 'PLUS SWORDS, LUCAN, TALLAGHT & MORE' },
  { value: '1', suffix: 'VISIT', label: 'MOST JOBS DONE IN ONE GO' },
  { value: '6', suffix: 'DAYS', label: 'MON–FRI 08–18 · SAT 08–16' },
]

// icon: key in components/icons.jsx; price: big accent figure; note: shown instead of price
export const services = [
  {
    icon: 'wrench',
    title: 'General repairs & assembly',
    items: [
      'Furniture assembly — IKEA, JYSK, Argos, Wayfair',
      'Shelves, mirrors and curtain rails',
      'TV wall mounting with tidy cables',
      'Door and lock adjustments',
    ],
    price: '€70–€150',
    priceLabel: 'typical job',
  },
  {
    icon: 'drop',
    title: 'Basic plumbing',
    items: ['Tap and shower replacement', 'Minor leak repairs', 'Toilet flush repairs', 'Appliance hook-ups where applicable'],
    price: '€80–€150',
    priceLabel: 'typical job',
  },
  {
    icon: 'bolt',
    title: 'Basic electrical',
    items: ['Light fittings and switches', 'Socket faceplate swaps', 'Smoke alarm installation', 'Outdoor light installation'],
    note: 'Major electrical work is referred to a certified REC electrician.',
  },
  {
    icon: 'roller',
    title: 'Painting & decorating',
    items: [
      'Interior painting — rooms, apartments, houses',
      'Small plaster and filler repairs',
      'Skirting board and laminate installation',
    ],
    price: 'from €200',
    priceLabel: 'small room repaint',
  },
  {
    icon: 'leaf',
    title: 'Garden & outdoor',
    items: [
      'Power washing — driveways, patios, decking',
      'Fence and gate repairs',
      'Decking touch-ups and maintenance',
      'Garden furniture assembly',
    ],
    price: '€100–€250',
    priceLabel: 'typical job',
  },
  {
    icon: 'saw',
    title: 'Carpentry & fixes',
    items: [
      'Door trimming, hinges and handles',
      'Skirting and architrave touch-ups',
      'Small shelving and storage builds',
      'Minor laminate flooring repairs',
    ],
    note: 'Larger carpentry projects are quoted after inspection.',
  },
]

export const work = [
  { src: stairs, alt: 'Wooden stairs lit by LED strips', caption: 'LED stair lights with 2 sensors' },
  { src: waterfall, alt: 'Slate garden wall with a waterfall', caption: 'Waterfall wall, built from zero' },
  { src: mirror, alt: 'Round mirror with LED backlight', caption: 'Backlit LED mirror fitted' },
  { src: fence, alt: 'Slatted fence with wall lights', caption: 'New fence wall with lights' },
  { src: shower, alt: 'Quadrant shower enclosure', caption: 'Quadrant shower doors fitted' },
  { src: bunkBed, alt: 'Pink and white bunk bed', caption: 'Bunk bed for kids, assembled' },
  { src: chandelier, alt: 'Large crystal chandelier', caption: 'Large crystal chandelier fitted' },
  { src: floor, alt: 'Light oak laminate floor', caption: 'Laminate flooring installation' },
]

export const steps = [
  { title: 'Get in touch', text: 'Call, WhatsApp or send a few photos of the job.' },
  { title: 'Clear quote', text: 'A detailed quote before any work starts. No hidden fees.' },
  { title: 'Job done', text: 'My own tools and materials — often finished in a single visit.' },
  { title: 'Tidy finish', text: 'Packaging and small waste taken away. Receipt or invoice for every job.' },
]

export const promises = [
  { title: 'Satisfaction guarantee', text: 'Not happy? Tell me and I’ll make it right.' },
  { title: 'Transparent pricing', text: 'Detailed quote first, no hidden fees.' },
  { title: 'Fully insured', text: 'For handyman services in Ireland.' },
  { title: 'On time', text: 'Any delay is communicated promptly.' },
  { title: 'Safety first', text: 'Proper safety protocols on every job.' },
  { title: 'Eco-friendly', text: 'Sustainable materials where possible.' },
]

export const hours = [
  { days: 'Mon–Fri', time: '08:00–18:00' },
  { days: 'Sat', time: '08:00–16:00' },
  { days: 'Sun', time: 'Closed', muted: true },
]

export const reviews = [
  { text: 'Fast, professional and trustworthy. Furniture assembled perfectly.', name: 'Aisling', area: 'Dublin 8' },
  { text: 'On time and very tidy. Mounted our TV and fitted lights in one visit.', name: 'Mark', area: 'Clontarf' },
  { text: 'Great communication and fair price. Highly recommend.', name: 'Sarah', area: 'Dún Laoghaire' },
  { text: 'Fixed a leaking tap and adjusted doors the same day. Excellent work.', name: 'Liam', area: 'Rathmines' },
  { text: 'Power washed our driveway — looks like new. Will book again.', name: 'Ciara', area: 'Swords' },
  { text: 'Repainted our small room quickly with a clean finish.', name: 'Patrick', area: 'Drumcondra' },
]

export const areas = ['D1–D24', 'Swords', 'Blanchardstown', 'Lucan', 'Tallaght', 'Dundrum', 'Blackrock']

// `call: true` renders the phone number in the answer as a tel: link
export const faqs = [
  {
    q: 'What areas in Dublin do you cover?',
    a: 'Dublin City and surrounding areas: D1–D24, Swords, Blanchardstown, Lucan, Tallaght, Dundrum, Blackrock, and nearby.',
  },
  {
    q: 'How do you price jobs?',
    a: 'Small jobs are usually a fixed call-out + materials. Larger jobs are quoted upfront after a quick assessment or photos.',
  },
  { q: 'Do you offer same-day or emergency visits?', a: 'When possible, yes. Please call', call: true, after: 'for urgent requests.' },
  { q: 'What payment methods do you accept?', a: 'Cash, bank transfer and card. A receipt or invoice is provided for every job.' },
  { q: 'Are you insured?', a: 'Yes, fully insured for handyman services in Ireland.' },
  {
    q: 'Do you remove packaging and waste?',
    a: 'Yes, small amounts are removed at the end of the job. For larger disposals proper collection can be arranged.',
  },
]
