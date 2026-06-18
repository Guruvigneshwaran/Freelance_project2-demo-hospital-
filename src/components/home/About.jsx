import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, ChevronRight, GraduationCap, Languages, Clock } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { DOCTOR, CLINIC } from '../../utils/constants'
import { staggerContainer, fadeLeft, fadeRight, fadeUp } from '../../utils/animations'

const HIGHLIGHTS = [
  '26+ years of clinical excellence',
  'Expert in joint replacement & spine surgery',
  'Minimally invasive surgical techniques',
  'Compassionate, patient-centred approach',
  'Advanced AO Trauma certified',
  'English & Tamil consultation available',
]

export default function About() {
  return (
    <section className="section-padding bg-white" aria-label="About the doctor">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Image column */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            {/* Decorative backdrop */}
            <div className="absolute -top-6 -left-6 w-48 h-48 md:w-64 md:h-64 bg-primary-50 rounded-3xl -z-10" aria-hidden="true" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 md:w-48 md:h-48 bg-accent-50 rounded-3xl -z-10" aria-hidden="true" />

            <motion.div variants={fadeLeft} className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/5] max-w-md mx-auto lg:mx-0">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&q=80"
                alt={`${DOCTOR.name} at ${CLINIC.name}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Overlay card */}
              <motion.div
                variants={fadeUp}
                className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl shadow-lg p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <GraduationCap size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-dark text-sm">{DOCTOR.qualifications}</p>
                    <p className="text-slate-500 text-xs">{DOCTOR.specialization}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating badges */}
            <motion.div
              variants={fadeUp}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-8 -right-4 md:top-12 md:-right-6 bg-white shadow-lg rounded-2xl px-4 py-3 hidden sm:block"
            >
              <p className="font-heading font-bold text-2xl text-primary-600">26+</p>
              <p className="text-slate-500 text-xs font-medium">Years Exp.</p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-2 left-4 md:-bottom-4 bg-white shadow-lg rounded-2xl px-4 py-3 hidden sm:block"
            >
              <p className="font-heading font-bold text-2xl text-accent-600">10K+</p>
              <p className="text-slate-500 text-xs font-medium">Patients</p>
            </motion.div>
          </motion.div>

          {/* Content column */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <SectionHeader
              badge="About Doctor"
              title="Meet Your"
              highlight="Orthopaedic Expert"
              center={false}
            />

            <motion.p variants={fadeRight} className="text-slate-600 leading-relaxed mb-4">
              {DOCTOR.bio}
            </motion.p>
            <motion.p variants={fadeRight} className="text-slate-600 leading-relaxed mb-8">
              {DOCTOR.bio2}
            </motion.p>

            {/* Highlights */}
            <motion.ul variants={staggerContainer(0.08)} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
              {HIGHLIGHTS.map(item => (
                <motion.li key={item} variants={fadeRight} className="flex items-start gap-2.5">
                  <CheckCircle size={16} className="text-accent-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">{item}</span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Info pills */}
            <motion.div variants={fadeRight} className="flex flex-wrap gap-3 mb-8">
              <span className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 rounded-full px-4 py-2 text-sm font-medium">
                <Clock size={14} />
                {CLINIC.fee} Consultation Fee
              </span>
              <span className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 rounded-full px-4 py-2 text-sm font-medium">
                <Languages size={14} />
                {DOCTOR.languages.join(' & ')}
              </span>
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeRight} className="flex flex-wrap gap-3">
              <Link to="/doctor-details" className="btn-primary">
                View Full Profile
                <ChevronRight size={16} />
              </Link>
              <Link to="/appointment-booking" className="btn-secondary">
                Book Now
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
