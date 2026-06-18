import { motion } from 'framer-motion'
import { Bone, Activity, Zap, Shield, Heart, RefreshCw, ArrowRight } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { SERVICES } from '../../utils/constants'
import { staggerContainer, fadeUp } from '../../utils/animations'

const ICON_MAP = { Bone, Activity, Zap, Shield, Heart, RefreshCw }

const COLOR_MAP = {
  primary:   { card: 'hover:border-primary-200',  iconBg: 'bg-primary-50  group-hover:bg-primary-100', iconColor: 'text-primary-600',  glow: 'group-hover:shadow-glow'     },
  secondary: { card: 'hover:border-sky-200',      iconBg: 'bg-sky-50      group-hover:bg-sky-100',     iconColor: 'text-sky-600',      glow: 'group-hover:shadow-glow-sky' },
  accent:    { card: 'hover:border-teal-200',     iconBg: 'bg-teal-50     group-hover:bg-teal-100',    iconColor: 'text-teal-600',     glow: 'group-hover:shadow-glow-teal'},
}

export default function Services() {
  return (
    <section className="section-padding bg-surface" aria-label="Our services">
      <div className="container-custom">
        <SectionHeader
          badge="What We Treat"
          title="Our"
          highlight="Specialised Services"
          subtitle="Comprehensive orthopaedic care covering the full spectrum of bone, joint, and musculoskeletal conditions."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {SERVICES.map((svc) => {
            const Icon  = ICON_MAP[svc.icon] || Activity
            const color = COLOR_MAP[svc.color] || COLOR_MAP.primary
            return (
              <motion.article
                key={svc.title}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className={`group card card-hover border border-slate-100 ${color.card} ${color.glow} p-6 md:p-7 cursor-default transition-all duration-300`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${color.iconBg} flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110`}>
                  <Icon size={26} className={`${color.iconColor} transition-transform duration-300 group-hover:rotate-6`} />
                </div>

                {/* Content */}
                <h3 className="font-heading font-bold text-dark text-lg mb-2 group-hover:text-primary-700 transition-colors">
                  {svc.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{svc.desc}</p>

                {/* Learn more */}
                <div className="flex items-center gap-1.5 text-primary-500 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                  Learn more <ArrowRight size={12} />
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
