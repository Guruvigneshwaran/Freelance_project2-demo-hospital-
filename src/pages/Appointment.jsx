import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { CalendarCheck } from 'lucide-react'
import AppointmentForm from '../components/appointment/AppointmentForm'
import AppointmentInfo from '../components/appointment/AppointmentInfo'
import { pageTransition } from '../utils/animations'

export default function Appointment() {
  useEffect(() => {
    document.title = 'Book Appointment | Rajan\'s Bone & Joint Clinic'
  }, [])

  return (
    <motion.div {...pageTransition}>
      {/* Hero banner */}
      <section className="bg-gradient-hero text-white py-14 md:py-18 relative overflow-hidden" aria-label="Appointment booking header">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-0 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-400/20 rounded-full blur-3xl" />
        </div>
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0  }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center mx-auto mb-5">
              <CalendarCheck size={28} className="text-white" />
            </div>
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-3">Book an Appointment</h1>
            <p className="text-blue-100 text-base md:text-lg max-w-xl mx-auto">
              Schedule your consultation with Dr. Balaji Govindarajan. We typically confirm within 24 hours.
            </p>
          </motion.div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 15C1080 55 720 0 360 30C180 45 0 15 0 15L0 60Z" fill="#F8FAFC" />
          </svg>
        </div>
      </section>

      {/* Form + Info */}
      <section className="section-padding" aria-label="Appointment booking form">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 items-start">
            {/* Form – wider */}
            <div className="lg:col-span-2">
              <AppointmentForm />
            </div>
            {/* Info sidebar */}
            <div className="lg:col-span-1">
              <AppointmentInfo />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
