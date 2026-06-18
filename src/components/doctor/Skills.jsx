import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import { SKILLS } from '../../utils/constants'
import { staggerContainer, fadeUp } from '../../utils/animations'
import { useInView } from '../../hooks/useInView'

function SkillBar({ label, pct }) {
  const { ref, inView } = useInView(0.3)

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-dark font-medium text-sm">{label}</span>
        <span className="font-heading font-bold text-primary-600 text-sm">{pct}%</span>
      </div>
      <div className="h-2.5 bg-primary-50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${pct}%` : 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="h-full rounded-full bg-gradient-primary relative"
        >
          <div className="absolute inset-0 bg-white/20 rounded-full" />
        </motion.div>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section className="section-padding bg-white" aria-label="Skills and expertise">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl"
          >
            <img
              src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=700&q=80"
              alt="Orthopaedic surgery in progress"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Overlay card */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lg">
              <p className="font-heading font-bold text-dark text-sm mb-1">Expertise Level</p>
              <p className="text-slate-500 text-xs">Based on 26+ years of clinical practice and patient outcomes</p>
              <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[97%] bg-gradient-primary rounded-full" />
              </div>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <SectionHeader
              badge="Expertise"
              title="Clinical"
              highlight="Proficiency"
              subtitle="Measured through years of hands-on practice and patient outcomes."
              center={false}
            />

            <motion.div variants={fadeUp} className="space-y-5 md:space-y-6">
              {SKILLS.map((skill) => (
                <SkillBar key={skill.label} label={skill.label} pct={skill.pct} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
