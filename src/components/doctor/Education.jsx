import { motion } from 'framer-motion'
import { GraduationCap, Award, BookOpen, MapPin, Calendar } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { EDUCATION } from '../../utils/constants'
import { staggerContainer, fadeUp } from '../../utils/animations'

const ICON_MAP = { GraduationCap, Award, BookOpen }

export default function Education() {
  return (
    <section className="section-padding bg-white" aria-label="Education and qualifications">
      <div className="container-custom">
        <SectionHeader
          badge="Qualifications"
          title="Education &"
          highlight="Training"
          subtitle="A strong academic foundation combined with advanced clinical training."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6"
        >
          {EDUCATION.map((edu, i) => {
            const Icon = ICON_MAP[edu.icon] || GraduationCap
            const colors = [
              { bg: 'bg-primary-50', iconBg: 'bg-primary-100', iconColor: 'text-primary-600', border: 'border-primary-100', accent: 'text-primary-600' },
              { bg: 'bg-sky-50',     iconBg: 'bg-sky-100',     iconColor: 'text-sky-600',     border: 'border-sky-100',     accent: 'text-sky-600'     },
              { bg: 'bg-teal-50',    iconBg: 'bg-teal-100',    iconColor: 'text-teal-600',    border: 'border-teal-100',    accent: 'text-teal-600'    },
            ][i % 3]

            return (
              <motion.article
                key={edu.degree}
                variants={fadeUp}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`card border ${colors.border} ${colors.bg} p-6 md:p-7`}
              >
                <div className={`w-12 h-12 rounded-2xl ${colors.iconBg} flex items-center justify-center mb-5`}>
                  <Icon size={22} className={colors.iconColor} />
                </div>
                <h3 className="font-heading font-bold text-dark text-lg mb-1">{edu.degree}</h3>
                <p className={`font-semibold text-sm ${colors.accent} mb-3`}>{edu.institution}</p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                    <MapPin size={12} className="flex-shrink-0" />
                    {edu.location}
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                    <Calendar size={12} className="flex-shrink-0" />
                    {edu.year}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
