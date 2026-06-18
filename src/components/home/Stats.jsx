import { motion } from 'framer-motion'
import { Calendar, Users, Activity, Award } from 'lucide-react'
import AnimatedCounter from '../ui/AnimatedCounter'
import { STATS } from '../../utils/constants'
import { staggerContainer, fadeUp } from '../../utils/animations'

const ICON_MAP = { Calendar, Users, Activity, Stethoscope: Activity, Award }

const COLORS = [
  { bg: 'bg-primary-50',   border: 'border-primary-100',  icon: 'bg-primary-100 text-primary-600',  text: 'text-primary-600'  },
  { bg: 'bg-sky-50',       border: 'border-sky-100',       icon: 'bg-sky-100 text-sky-600',          text: 'text-sky-600'      },
  { bg: 'bg-teal-50',      border: 'border-teal-100',      icon: 'bg-teal-100 text-teal-600',        text: 'text-teal-600'     },
  { bg: 'bg-indigo-50',    border: 'border-indigo-100',    icon: 'bg-indigo-100 text-indigo-600',    text: 'text-indigo-600'   },
]

export default function Stats() {
  return (
    <section className="relative -mt-8 md:-mt-12 z-20 pb-8" aria-label="Statistics">
      <div className="container-custom">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {STATS.map((stat, i) => {
            const Icon  = ICON_MAP[stat.icon] || Award
            const color = COLORS[i % COLORS.length]
            return (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`card card-hover ${color.bg} border ${color.border} p-5 md:p-6 flex flex-col items-center text-center gap-2 md:gap-3`}
              >
                <div className={`w-11 h-11 md:w-12 md:h-12 rounded-2xl ${color.icon} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={20} />
                </div>
                <div>
                  <p className={`font-heading font-extrabold text-2xl md:text-3xl ${color.text} leading-none`}>
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-slate-500 text-xs md:text-sm font-medium mt-1">{stat.label}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
