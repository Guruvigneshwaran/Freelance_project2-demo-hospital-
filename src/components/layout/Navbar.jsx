import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, ChevronRight } from 'lucide-react'
import { NAV_LINKS, CLINIC } from '../../utils/constants'

export default function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname])

  return (
    <>
      {/* Top bar */}
      <div className="hidden md:block bg-primary-900 text-primary-100 text-xs py-2">
        <div className="container-custom flex items-center justify-between">
          <span>Dr. Arjun Mehta Clinic –  Chennai</span>
          <a href={`tel:${CLINIC.phone}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Phone size={11} />
            {CLINIC.phone}
          </a>
        </div>
      </div>

      {/* Main navbar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.08)]'
            : 'bg-white/90 backdrop-blur-md'
        }`}
      >
        <nav className="container-custom flex items-center justify-between h-16 md:h-20" aria-label="Main navigation">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="Dr. Balaji Govindarajan – Home">
            <div className="relative w-10 h-10 md:w-12 md:h-12">
              <div className="absolute inset-0 rounded-xl bg-gradient-primary opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6 md:w-7 md:h-7">
                  <path d="M16 6v20M6 16h20" stroke="white" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div>
              <p className="font-heading font-bold text-sm md:text-base text-dark leading-tight">Dr. Arjun Mehta</p>
              <p className="text-[10px] md:text-xs text-slate-500 font-medium tracking-wide">Orthopaedic Specialist</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {NAV_LINKS.map(({ label, path }) => {
              const active = location.pathname === path
              return (
                <li key={path}>
                  <Link
                    to={path}
                    className={`relative px-4 py-2 rounded-full font-medium text-sm transition-all duration-200 ${
                      active
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-slate-600 hover:text-primary-600 hover:bg-slate-50'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {label}
                    {active && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-full bg-primary-50 -z-10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${CLINIC.phone}`}
              className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600 transition-colors font-medium"
            >
              <span className="w-7 h-7 rounded-full bg-primary-50 flex items-center justify-center">
                <Phone size={13} className="text-primary-600" />
              </span>
              {CLINIC.phone}
            </a>
            <Link to="/appointment-booking" className="btn-primary text-sm px-5 py-2.5">
              Book Now
              <ChevronRight size={14} />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(v => !v)}
            className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={open ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0    }}
                exit={{    opacity: 0, rotate:  90  }}
                transition={{ duration: 0.15 }}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{    opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{    x: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-white shadow-2xl md:hidden flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div>
                  <p className="font-heading font-bold text-dark">Menu</p>
                  <p className="text-xs text-slate-500">Rajan's Clinic</p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto py-4 px-4">
                <ul className="space-y-1" role="list">
                  {NAV_LINKS.map(({ label, path }, i) => {
                    const active = location.pathname === path
                    return (
                      <motion.li
                        key={path}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0  }}
                        transition={{ delay: i * 0.06 }}
                      >
                        <Link
                          to={path}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                            active
                              ? 'bg-primary-50 text-primary-600'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-primary-600'
                          }`}
                          aria-current={active ? 'page' : undefined}
                        >
                          <span className={`w-2 h-2 rounded-full ${active ? 'bg-primary-600' : 'bg-slate-300'}`} />
                          {label}
                        </Link>
                      </motion.li>
                    )
                  })}
                </ul>
              </nav>

              {/* Drawer footer */}
              <div className="p-4 border-t border-slate-100 space-y-3">
                <a
                  href={`tel:${CLINIC.phone}`}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 text-slate-700 text-sm font-medium hover:bg-primary-50 hover:text-primary-600 transition-all"
                >
                  <Phone size={15} className="text-primary-500" />
                  {CLINIC.phone}
                </a>
                <Link to="/appointment-booking" className="btn-primary w-full justify-center text-sm">
                  Book Appointment
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
