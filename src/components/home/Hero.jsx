import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ChevronRight, Phone, Calendar, Star, Award, Users, Activity,
  Stethoscope, Bone, Shield, HeartPulse,
} from 'lucide-react'
import { DOCTOR, CLINIC } from '../../utils/constants'
import { staggerContainer, fadeUp, fadeLeft, fadeRight, scaleIn } from '../../utils/animations'

const FLOATING_ICONS = [
  { Icon: Stethoscope, pos: 'top-12 left-8',    size: 22, delay: 0,   color: 'bg-blue-100 text-primary-600'  },
  { Icon: HeartPulse,  pos: 'top-24 right-6',   size: 20, delay: 1,   color: 'bg-teal-100 text-accent-600'   },
  { Icon: Bone,        pos: 'bottom-24 left-6',  size: 20, delay: 2,   color: 'bg-sky-100 text-secondary-600' },
  { Icon: Shield,      pos: 'bottom-12 right-8', size: 22, delay: 0.5, color: 'bg-indigo-100 text-indigo-600' },
  { Icon: Activity,    pos: 'top-1/2 left-2',    size: 18, delay: 1.5, color: 'bg-purple-100 text-purple-600' },
]

export default function Hero() {
  return (
    <section
      className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden bg-gradient-hero"
      aria-label="Hero section"
    >
      {/* Animated mesh background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-float" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-float-delayed" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl animate-float-slow" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

      <div className="container-custom relative z-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left – content */}
          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            animate="visible"
            className="text-white text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="mb-6 flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white/90 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" />
                Top Orthopaedic Specialist · Chennai
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-4"
            >
              {DOCTOR.name}
            </motion.h1>

            {/* Qualification pill */}
            <motion.p
              variants={fadeUp}
              className="text-blue-200 text-base md:text-lg font-medium mb-3"
            >
              {DOCTOR.qualifications}
            </motion.p>

            {/* Tagline */}
            <motion.p
              variants={fadeUp}
              className="text-xl md:text-2xl font-heading font-semibold text-accent-300 mb-6"
            >
              "{DOCTOR.tagline}"
            </motion.p>

            {/* Mini stats */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              {[
                { icon: Award,  val: '26+ Yrs', label: 'Experience'   },
                { icon: Users,  val: '10K+',    label: 'Patients'     },
                { icon: Star,   val: '5.0',     label: 'Rating'       },
              ].map(({ icon: Icon, val, label }) => (
                <div key={label} className="flex items-center gap-2 bg-white/10 backdrop-blur border border-white/15 rounded-full px-4 py-2">
                  <Icon size={14} className="text-accent-300" />
                  <span className="font-heading font-bold text-white text-sm">{val}</span>
                  <span className="text-white/60 text-xs">{label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <Link
                to="/appointment-booking"
                className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold rounded-full px-7 py-3.5 hover:bg-primary-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl text-sm md:text-base"
              >
                <Calendar size={16} />
                Book Appointment
              </Link>
              <Link
                to="/doctor-details"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/25 text-white font-semibold rounded-full px-7 py-3.5 hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5 text-sm md:text-base"
              >
                View Profile
                <ChevronRight size={16} />
              </Link>
            </motion.div>

            {/* Phone CTA */}
            <motion.div variants={fadeUp} className="mt-6 flex justify-center lg:justify-start">
              <a
                href={`tel:${CLINIC.phone}`}
                className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone size={13} />
                </span>
                Or call us: <strong className="font-semibold ml-1">{CLINIC.phone}</strong>
              </a>
            </motion.div>
          </motion.div>

          {/* Right – doctor image */}
          <motion.div
            variants={staggerContainer(0.1, 0.3)}
            initial="hidden"
            animate="visible"
            className="flex justify-center lg:justify-end relative"
          >
            {/* Floating icons */}
            {FLOATING_ICONS.map(({ Icon, pos, size, delay, color }, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                className={`absolute z-20 ${pos}`}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, delay, ease: 'easeInOut' }}
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl ${color} flex items-center justify-center shadow-lg`}>
                  <Icon size={size} />
                </div>
              </motion.div>
            ))}

            {/* Decorative rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full border border-white/10 animate-spin-slow" />
              <div className="absolute w-80 h-80 md:w-[420px] md:h-[420px] rounded-full border border-white/05 animate-spin-reverse" />
            </div>

            {/* Doctor image card */}
            <motion.div variants={scaleIn} className="relative z-10">
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 md:w-96 md:h-[480px] rounded-3xl overflow-hidden shadow-2xl">
                {/* Gradient overlay on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent z-10" />
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80"
                  alt={`${DOCTOR.name} – ${DOCTOR.specialization}`}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  fetchpriority="high"
                />
                {/* Card overlay at bottom */}
                <div className="absolute bottom-4 left-4 right-4 z-20 glass rounded-2xl p-3 md:p-4">
                  <p className="font-heading font-bold text-white text-sm md:text-base">{DOCTOR.name}</p>
                  <p className="text-white/80 text-xs md:text-sm">{DOCTOR.specialization}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} className="text-amber-400 fill-amber-400" />
                    ))}
                    <span className="text-white/70 text-xs ml-1">5.0 Rating</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 80L1440 80L1440 20C1080 70 720 0 360 40C180 60 0 20 0 20L0 80Z" fill="#F8FAFC" />
        </svg>
      </div>
    </section>
  )
}
