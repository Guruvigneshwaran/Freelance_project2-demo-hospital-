import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../../utils/animations'

export default function SectionHeader({ badge, title, highlight, subtitle, center = true, light = false }) {
  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}
    >
      {badge && (
        <motion.div variants={fadeUp} className="mb-4">
          <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase ${
            light
              ? 'bg-white/20 text-white'
              : 'bg-primary-50 text-primary-600 border border-primary-100'
          }`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
            {badge}
          </span>
        </motion.div>
      )}

      <motion.h2
        variants={fadeUp}
        className={`font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight ${
          light ? 'text-white' : 'text-dark'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className={light ? 'text-accent-100' : 'bg-gradient-primary bg-clip-text text-transparent'}>
            {highlight}
          </span>
        )}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mt-4 text-base md:text-lg leading-relaxed max-w-2xl ${center ? 'mx-auto' : ''} ${
            light ? 'text-blue-100' : 'text-slate-500'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
