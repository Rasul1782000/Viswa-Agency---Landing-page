import React from 'react'
import { Link } from 'react-router-dom'

const quickLinks = [
  { name: 'Home', to: '/home' },
  { name: 'About', to: '/about' },
  { name: 'Services', to: '/services' },
  { name: 'Journal', to: '/journal' },
  { name: 'Contact', to: '/contact' },
]

const services = [
  'Search Engine Optimization',
  'Paid Media',
  'Social Media Marketing',
  'Content Marketing',
  'Email & Lifecycle',
  'Web Design & Conversion',
]

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 pt-16 md:pt-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/home" className="text-2xl md:text-3xl font-bold text-white font-[Dancing_Script]">
              Viswa Agency
            </Link>
            <p className="text-white/55 text-sm mt-4 leading-relaxed">
              Strategy. Execution. Impact. Data-driven digital marketing founded on a belief in
              honoring your business — no waste, no excess.
            </p>
            <Link
              to="/book"
              className="inline-block mt-6 px-6 py-2.5 rounded-full border border-white/20 text-white/80 text-xs tracking-wide hover:bg-white/10 hover:text-white transition-all"
            >
              Book a consultation
            </Link>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white/40 text-xs uppercase tracking-[0.25em] mb-5">Company</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white/40 text-xs uppercase tracking-[0.25em] mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Location */}
          <div>
            <h4 className="text-white/40 text-xs uppercase tracking-[0.25em] mb-5">Visit us</h4>
            <ul className="space-y-4 text-sm">
              <li className="text-white/70 leading-relaxed">
                Vasantham Complex, Salai St,
                <br />
                near Raj Plastic, Ramanathapuram,
                <br />
                Tamil Nadu 623501, India
              </li>
              <li>
                <a href="tel:+917418023787" className="text-white/70 hover:text-white transition-colors">
                  +91 74180 23787
                </a>
              </li>
              <li>
                <a href="mailto:hello@viswaagency.com" className="text-white/70 hover:text-white transition-colors">
                  hello@viswaagency.com
                </a>
              </li>
              <li className="text-white/40 text-xs uppercase tracking-widest">
                Mon - Sat · 9:00 AM - 7:00 PM IST
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 pb-8">
          <p className="text-white/40 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Viswa Agency. All rights reserved. Kasi Viswanath — Founder.
          </p>
          <p className="text-white/40 text-xs text-center md:text-right">
            No waste, no excess — just marketing that delivers real ROI.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer