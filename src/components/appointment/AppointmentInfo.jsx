import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Mail, Star, IndianRupee } from 'lucide-react'
import { CLINIC, DOCTOR, HOURS } from '../../utils/constants'
import { staggerContainer, fadeUp } from '../../utils/animations'

const INFO_ITEMS = [
  {
    icon: MapPin,
    title: 'Clinic Address',
    content: `${CLINIC.name}\n${CLINIC.address}\n${CLINIC.city}, ${CLINIC.state} – ${CLINIC.pincode}`,
    href: CLINIC.mapUrl,
    color: 'bg-primary-50 text-primary-600',
  },
  {
    icon: Phone,
    title: 'Phone',
    content: CLINIC.phone,
    href: `tel:${CLINIC.phone}`,
    color: 'bg-sky-50 text-sky-600',
  },
  {
    icon: Mail,
    title: 'Email',
    content: CLINIC.email,
    href: `mailto:${CLINIC.email}`,
    color: 'bg-teal-50 text-teal-600',
  },
  {
    icon: IndianRupee,
    title: 'Consultation Fee',
    content: `Starting from ${CLINIC.fee}`,
    color: 'bg-emerald-50 text-emerald-600',
  },
]

export default function AppointmentInfo() {
  return (
    <motion.aside
      variants={staggerContainer(0.1)}
      initial="hidden"
      animate="visible"
      className="space-y-5"
      aria-label="Appointment information"
    >
      {/* Doctor card */}
      <motion.div variants={fadeUp} className="card border border-slate-100 p-5 flex items-center gap-4">
        <img
          src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&q=80"
          alt={DOCTOR.name}
          className="w-16 h-16 rounded-2xl object-cover object-top shadow"
          loading="lazy"
        />
        <div>
          <p className="font-heading font-bold text-dark text-sm">{DOCTOR.name}</p>
          <p className="text-slate-500 text-xs mt-0.5">{DOCTOR.qualifications}</p>
          <div className="flex items-center gap-1 mt-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={10} className="text-amber-400 fill-amber-400" />
            ))}
            <span className="text-xs text-slate-400 ml-1">5.0</span>
          </div>
        </div>
      </motion.div>

      {/* Info items */}
      {INFO_ITEMS.map(({ icon: Icon, title, content, href, color }) => (
        <motion.div
          key={title}
          variants={fadeUp}
          className="card border border-slate-100 p-4 flex items-start gap-3"
        >
          <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
            <Icon size={17} />
          </div>
          <div>
            <p className="font-heading font-semibold text-dark text-sm mb-0.5">{title}</p>
            {href ? (
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-slate-500 text-sm hover:text-primary-600 transition-colors whitespace-pre-line leading-relaxed"
              >
                {content}
              </a>
            ) : (
              <p className="text-slate-500 text-sm whitespace-pre-line leading-relaxed">{content}</p>
            )}
          </div>
        </motion.div>
      ))}

      {/* Clinic hours */}
      <motion.div variants={fadeUp} className="card border border-slate-100 p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <Clock size={17} />
          </div>
          <p className="font-heading font-semibold text-dark text-sm">Clinic Hours</p>
        </div>
        <div className="space-y-2 pl-1">
          {HOURS.map(({ day, morning, evening }) => (
            <div key={day} className="text-sm">
              <span className="font-medium text-dark">{day}</span>
              {morning !== 'Closed' ? (
                <div className="text-slate-500 text-xs mt-0.5 space-y-0.5">
                  <p>Morning: {morning}</p>
                  <p>Evening: {evening}</p>
                </div>
              ) : (
                <p className="text-red-400 text-xs mt-0.5">Closed</p>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Map embed placeholder */}
      <motion.div variants={fadeUp}>
        <a
          href={CLINIC.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-2xl overflow-hidden aspect-video bg-primary-50 border border-primary-100 hover:border-primary-300 transition-colors relative group"
          aria-label="View clinic on Google Maps"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-primary-600">
            <MapPin size={28} />
            <p className="font-semibold text-sm">View on Google Maps</p>
            <p className="text-xs text-primary-400">Nandanam, Chennai</p>
          </div>
          <div className="absolute inset-0 bg-primary-600/5 group-hover:bg-primary-600/10 transition-colors" />
        </a>
      </motion.div>
    </motion.aside>
  )
}
