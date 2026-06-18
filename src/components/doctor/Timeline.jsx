import { motion } from 'framer-motion'
import { Trophy, Star } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { ACHIEVEMENTS } from '../../utils/constants'
import { staggerContainer, fadeUp, fadeLeft, fadeRight } from '../../utils/animations'

export default function Timeline() {
  return (
    <section className="section-padding bg-surface" aria-label="Career timeline and achievements">
      <div className="container-custom">
        <SectionHeader
          badge="Journey"
          title="Career"
          highlight="Milestones"
          subtitle="Two decades of dedication, excellence, and breakthroughs in orthopaedic care."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="relative"
        >
          {/* Centre line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-primary-400 to-accent-400 hidden md:block -translate-x-0.5" aria-hidden="true" />

          <div className="space-y-8 md:space-y-12">
            {ACHIEVEMENTS.map((item, i) => {
              const isLeft = i % 2 === 0
              return (
                <motion.div
                  key={item.year + item.title}
                  variants={isLeft ? fadeLeft : fadeRight}
                  className={`flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Card */}
                  <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                    <motion.article
                      whileHover={{ y: -3, transition: { duration: 0.2 } }}
                      className="card card-hover border border-slate-100 p-5 md:p-6 inline-block w-full"
                    >
                      <div className={`flex items-start gap-3 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                        <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                          <Trophy size={18} className="text-primary-600" />
                        </div>
                        <div className={isLeft ? 'md:text-right flex-1' : 'flex-1'}>
                          <span className="inline-flex items-center gap-1.5 bg-primary-50 text-primary-600 text-xs font-bold rounded-full px-3 py-1 mb-2">
                            <Star size={10} className="fill-primary-500" />
                            {item.year}
                          </span>
                          <h3 className="font-heading font-bold text-dark text-base mb-1">{item.title}</h3>
                          <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </motion.article>
                  </div>

                  {/* Centre dot */}
                  <div className="hidden md:flex w-10 flex-shrink-0 flex-col items-center">
                    <div className="w-5 h-5 rounded-full bg-gradient-primary ring-4 ring-white shadow-glow flex-shrink-0" aria-hidden="true" />
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" aria-hidden="true" />
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
