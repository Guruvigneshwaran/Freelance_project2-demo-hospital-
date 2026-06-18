import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Phone, MapPin, Clock } from 'lucide-react'
import { CLINIC } from '../../utils/constants'
import { staggerContainer, fadeUp, scaleIn } from '../../utils/animations'

export default function CTABanner() {
  return (
    <section className="section-padding bg-surface" aria-label="Book appointment">
      <div className="container-custom">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-cta text-white"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
          </div>

          <div className="relative z-10 px-6 py-14 md:py-16 md:px-12 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              {/* Left */}
              <div>
                <motion.div variants={fadeUp} className="mb-3">
                  <span className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase border border-white/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-300 animate-pulse" />
                    Available Now
                  </span>
                </motion.div>
                <motion.h2 variants={fadeUp} className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
                  Ready to Reclaim<br />
                  <span className="text-accent-300">Your Mobility?</span>
                </motion.h2>
                <motion.p variants={fadeUp} className="text-blue-100 text-base md:text-lg leading-relaxed mb-8">
                  Schedule your consultation with Dr. Balaji Govindarajan today. Expert orthopaedic care, compassionate approach, and a path to a pain-free life.
                </motion.p>
                <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                  <Link
                    to="/appointment-booking"
                    className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold rounded-full px-7 py-3.5 hover:bg-primary-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl text-sm md:text-base"
                  >
                    <Calendar size={16} />
                    Book Appointment
                  </Link>
                  <a
                    href={`tel:${CLINIC.phone}`}
                    className="inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white font-semibold rounded-full px-7 py-3.5 hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5 text-sm md:text-base"
                  >
                    <Phone size={16} />
                    Call Now
                  </a>
                </motion.div>
              </div>

              {/* Right – info cards */}
              <motion.div variants={staggerContainer(0.1)} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: MapPin,
                    title: 'Clinic Location',
                    desc: `${CLINIC.address}, ${CLINIC.city} – ${CLINIC.pincode}`,
                  },
                  {
                    icon: Phone,
                    title: 'Direct Line',
                    desc: CLINIC.phone,
                    href: `tel:${CLINIC.phone}`,
                  },
                  {
                    icon: Clock,
                    title: 'Timings',
                    desc: 'Mon–Sat · 10AM–12PM & 6PM–7:30PM',
                  },
                  {
                    icon: Calendar,
                    title: 'Consultation Fee',
                    desc: `Starting from ${CLINIC.fee}`,
                  },
                ].map(({ icon: Icon, title, desc, href }) => (
                  <motion.div
                    key={title}
                    variants={scaleIn}
                    className="bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-4 hover:bg-white/15 transition-colors"
                  >
                    {href ? (
                      <a href={href} className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                          <Icon size={16} className="text-accent-300" />
                        </div>
                        <div>
                          <p className="font-heading font-semibold text-white text-sm">{title}</p>
                          <p className="text-blue-100 text-xs mt-0.5 leading-relaxed">{desc}</p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                          <Icon size={16} className="text-accent-300" />
                        </div>
                        <div>
                          <p className="font-heading font-semibold text-white text-sm">{title}</p>
                          <p className="text-blue-100 text-xs mt-0.5 leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
