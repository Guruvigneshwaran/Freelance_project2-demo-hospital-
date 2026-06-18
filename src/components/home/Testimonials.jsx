import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import StarRating from '../ui/StarRating'
import { TESTIMONIALS } from '../../utils/constants'
import { staggerContainer, fadeUp } from '../../utils/animations'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const touchStart = useRef(null)

  const go = (dir) => {
    setDirection(dir)
    setCurrent(c => (c + dir + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const variants = {
    enter:  (dir) => ({ opacity: 0, x: dir > 0 ?  60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
    exit:   (dir) => ({ opacity: 0, x: dir > 0 ? -40 :  40, transition: { duration: 0.3 } }),
  }

  const handleTouchStart = (e) => { touchStart.current = e.touches[0].clientX }
  const handleTouchEnd   = (e) => {
    if (!touchStart.current) return
    const diff = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1)
    touchStart.current = null
  }

  return (
    <section className="section-padding bg-white" aria-label="Patient testimonials">
      <div className="container-custom">
        <SectionHeader
          badge="Patient Stories"
          title="What Our"
          highlight="Patients Say"
          subtitle="Real experiences from patients who've regained their mobility and quality of life."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Main carousel */}
          <div
            className="relative max-w-3xl mx-auto"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="card shadow-card-hover p-8 md:p-10 text-center"
              >
                {/* Quote icon */}
                <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto mb-6">
                  <Quote size={20} className="text-primary-500 fill-primary-100" />
                </div>

                {/* Rating */}
                <div className="flex justify-center mb-5">
                  <StarRating rating={TESTIMONIALS[current].rating} size={18} />
                </div>

                {/* Review text */}
                <p className="text-slate-600 text-base md:text-lg leading-relaxed italic mb-8">
                  "{TESTIMONIALS[current].review}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 justify-center">
                  <img
                    src={TESTIMONIALS[current].avatar}
                    alt={TESTIMONIALS[current].name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-100"
                    loading="lazy"
                  />
                  <div className="text-left">
                    <p className="font-heading font-bold text-dark">{TESTIMONIALS[current].name}</p>
                    <p className="text-slate-400 text-sm">{TESTIMONIALS[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Prev / Next */}
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-card border border-slate-100 flex items-center justify-center text-slate-600 hover:text-primary-600 hover:border-primary-200 hover:shadow-card-hover transition-all duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-card border border-slate-100 flex items-center justify-center text-slate-600 hover:text-primary-600 hover:border-primary-200 hover:shadow-card-hover transition-all duration-200"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8" role="tablist" aria-label="Testimonial navigation">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 bg-primary-600' : 'w-2 bg-slate-200 hover:bg-slate-300'
                }`}
              />
            ))}
          </div>

          {/* Mini thumbnail previews */}
          <motion.div variants={fadeUp} className="flex justify-center gap-3 mt-8">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                aria-label={`View testimonial by ${t.name}`}
                className={`transition-all duration-200 ${
                  i === current ? 'ring-2 ring-primary-500 ring-offset-2 scale-110' : 'opacity-60 hover:opacity-100'
                } rounded-full`}
              >
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
