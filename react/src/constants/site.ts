export const site = {
  name: 'Viswa Agency',
  founder: 'Kasi Viswanath',
  email: 'hello@viswaagency.com',
  phone: '+91 74180 23787',
  phoneHref: 'tel:+917418023787',
  mailtoHref: 'mailto:hello@viswaagency.com',
  address:
    'Vasantham Complex, Salai St, near Raj Plastic, Ramanathapuram, Tamil Nadu 623501, India',
  hours: 'Mon - Sat · 9:00 AM - 7:00 PM IST',
  tagline: 'No waste, no excess — just marketing that delivers real ROI.',
  heroVideoUrl:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4',
} as const

export const navLinks = [
  { name: 'About', to: '/about' },
  { name: 'Services', to: '/services' },
  { name: 'Journal', to: '/journal' },
  { name: 'Contact', to: '/contact' },
] as const

export const quickLinks = [
  { name: 'Home', to: '/home' },
  ...navLinks,
] as const

export const footerServices = [
  'Search Engine Optimization',
  'Paid Media',
  'Social Media Marketing',
  'Content Marketing',
  'Email & Lifecycle',
  'Web Design & Conversion',
] as const

export const consultationFocus = [
  'Growth strategy',
  'Search engine optimization',
  'Paid media / ads',
  'Social media marketing',
  'Content marketing',
  'Email & lifecycle',
  'Web design & conversion',
] as const

export const budgetRanges = [
  'Under £1,000 / month',
  '£1,000 - £5,000 / month',
  '£5,000 - £15,000 / month',
  '£15,000+ / month',
] as const

export const processSteps = [
  { step: '01', label: 'Listen', text: 'We learn what matters to your business before recommending anything.' },
  { step: '02', label: 'Strategize', text: 'Every channel is aligned to a measurable business outcome.' },
  { step: '03', label: 'Execute', text: 'Disciplined execution, honest reporting, and sustainable growth.' },
] as const

export const aboutValues = [
  {
    title: 'Data-Driven',
    description:
      'Every decision is anchored in measurable outcomes. We pursue metrics that matter and report honestly.',
  },
  {
    title: 'Strategic Discipline',
    description:
      'No waste, no excess. Each dollar and hour is spent only where it drives sustainable growth.',
  },
  {
    title: 'Honoring Your Business',
    description:
      'We take the time to learn what matters to you before deciding what serves you best.',
  },
  {
    title: 'Real ROI',
    description:
      'Impact over vanity. We build marketing that delivers returns you can measure and reinvest.',
  },
] as const
