import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, Calendar, Phone, MapPin, Award, Languages } from 'lucide-react'
import { DOCTOR, CLINIC } from '../../utils/constants'
import { staggerContainer, fadeUp, fadeLeft, fadeRight } from '../../utils/animations'

export default function DoctorHero() {
  return (
    <section className="bg-gradient-hero text-white pt-10 pb-24 md:pt-14 md:pb-32 relative overflow-hidden" aria-label="Doctor profile hero">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
        >
          {/* Image */}
          <motion.div variants={fadeLeft} className="flex justify-center md:justify-start">
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-3xl bg-white/10 scale-105" aria-hidden="true" />
              <div className="relative w-56 h-64 sm:w-64 sm:h-80 md:w-72 md:h-96 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/20">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80"
                  alt={DOCTOR.name}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <Award size={14} className="text-white" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-dark text-sm">AO Certified</p>
                    <p className="text-slate-400 text-xs">Trauma Specialist</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div variants={staggerContainer(0.1)} className="text-center md:text-left">
            <motion.span variants={fadeUp} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-300 animate-pulse" />
              Orthopaedic Specialist
            </motion.span>

            <motion.h1 variants={fadeUp} className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-2 leading-tight">
              {DOCTOR.name}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-blue-200 font-medium text-base md:text-lg mb-4">
              {DOCTOR.qualifications}
            </motion.p>

            {/* Stars */}
            <motion.div variants={fadeUp} className="flex items-center gap-2 justify-center md:justify-start mb-6">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-white/70 text-sm">5.0 · 10,000+ patients</span>
            </motion.div>

            {/* Quick info grid */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3 mb-8">
              {[
                { icon: Calendar, label: 'Experience', val: '26+ Years'   },
                { icon: Award,    label: 'Awards',     val: '8+ Honours'  },
                { icon: MapPin,   label: 'Location',   val: 'Chennai, TN' },
                { icon: Languages,label: 'Languages',  val: 'EN & Tamil'  },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex items-center gap-2.5 bg-white/10 backdrop-blur border border-white/15 rounded-xl px-3 py-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-accent-300" />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">{label}</p>
                    <p className="text-white font-semibold text-sm">{val}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Link to="/appointment-booking" className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold rounded-full px-6 py-3 hover:bg-primary-50 transition-all hover:-translate-y-0.5 hover:shadow-lg text-sm">
                <Calendar size={15} />
                Book Appointment
              </Link>
              <a href={`tel:${CLINIC.phone}`} className="inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white font-semibold rounded-full px-6 py-3 hover:bg-white/20 transition-all hover:-translate-y-0.5 text-sm">
                <Phone size={15} />
                {CLINIC.phone}
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 80L1440 80L1440 20C1080 70 720 0 360 40C180 60 0 20 0 20L0 80Z" fill="#F8FAFC" />
        </svg>
      </div>
    </section>
  )
}
