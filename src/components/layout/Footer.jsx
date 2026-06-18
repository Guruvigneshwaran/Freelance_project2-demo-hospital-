import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Youtube, ArrowUpRight, Heart } from 'lucide-react'
import { CLINIC, NAV_LINKS, DOCTOR } from '../../utils/constants'

const SOCIAL = [
  { icon: Facebook,  href: '#', label: 'Facebook'  },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter,   href: '#', label: 'Twitter'   },
  { icon: Youtube,   href: '#', label: 'YouTube'   },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300" aria-label="Site footer">
      {/* Main footer */}
      <div className="container-custom py-14 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5 group" aria-label="Home">
              <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
                  <path d="M16 6v20M6 16h20" stroke="white" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="font-heading font-bold text-white text-sm leading-tight">{DOCTOR.name}</p>
                <p className="text-xs text-slate-400 font-medium">{DOCTOR.specialization}</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 mb-6">
              Providing world-class orthopaedic care in Chennai for over 26 years. Restoring movement, rebuilding lives — one patient at a time.
            </p>
            {/* Social */}
            <div className="flex items-center gap-2">
              {SOCIAL.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-5">Quick Links</h3>
            <ul className="space-y-3" role="list">
              {NAV_LINKS.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary-500 group-hover:w-2 transition-all duration-200" />
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/appointment-booking"
                  className="inline-flex items-center gap-1.5 text-sm text-primary-400 hover:text-primary-300 transition-colors font-medium mt-2"
                >
                  Book Appointment <ArrowUpRight size={13} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-5">Contact</h3>
            <ul className="space-y-4" role="list">
              <li>
                <a
                  href={`tel:${CLINIC.phone}`}
                  className="flex items-start gap-3 text-sm group hover:text-white transition-colors"
                >
                  <span className="mt-0.5 w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 transition-colors">
                    <Phone size={13} className="text-primary-400 group-hover:text-white" />
                  </span>
                  <span className="text-slate-400 group-hover:text-white transition-colors">{CLINIC.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="flex items-start gap-3 text-sm group hover:text-white transition-colors"
                >
                  <span className="mt-0.5 w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 transition-colors">
                    <Mail size={13} className="text-primary-400 group-hover:text-white" />
                  </span>
                  <span className="text-slate-400 group-hover:text-white transition-colors break-all">{CLINIC.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm group hover:text-white transition-colors"
                >
                  <span className="mt-0.5 w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 transition-colors">
                    <MapPin size={13} className="text-primary-400 group-hover:text-white" />
                  </span>
                  <span className="text-slate-400 group-hover:text-white transition-colors">
                    {CLINIC.address}, {CLINIC.city}, {CLINIC.state} – {CLINIC.pincode}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-5">Clinic Hours</h3>
            <ul className="space-y-3" role="list">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                  <Clock size={13} className="text-primary-400" />
                </span>
                <div>
                  <p className="text-sm text-white font-medium">Mon – Sat</p>
                  <p className="text-xs text-slate-400 mt-0.5">Morning: 10:00 AM – 12:00 PM</p>
                  <p className="text-xs text-slate-400">Evening: 6:00 PM – 7:30 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                  <Clock size={13} className="text-slate-500" />
                </span>
                <div>
                  <p className="text-sm text-slate-400 font-medium">Sunday</p>
                  <p className="text-xs text-slate-500 mt-0.5">Closed</p>
                </div>
              </li>
            </ul>
            <div className="mt-5 inline-flex items-center gap-1.5 bg-emerald-900/50 text-emerald-400 text-xs font-medium px-3 py-1.5 rounded-full border border-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open Now – Mon to Sat
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={11} className="text-red-400 fill-red-400 mx-0.5" /> for better healthcare
          </p>
        </div>
      </div>
    </footer>
  )
}
