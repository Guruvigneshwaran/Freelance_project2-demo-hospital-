import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react'

export default function Lightbox({ images, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex)
  const [direction, setDirection] = useState(0)

  const go = useCallback((dir) => {
    setDirection(dir)
    setCurrent(c => (c + dir + images.length) % images.length)
  }, [images.length])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape')      onClose()
      if (e.key === 'ArrowRight')  go(1)
      if (e.key === 'ArrowLeft')   go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, go])

  const img = images[current]

  const slideVariants = {
    enter:  (dir) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
    exit:   (dir) => ({ opacity: 0, x: dir > 0 ? -50 : 50, transition: { duration: 0.25 } }),
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Close lightbox"
      >
        <X size={20} />
      </button>

      {/* Counter */}
      <div className="absolute top-4 left-4 z-10 bg-white/10 rounded-full px-4 py-1.5 text-white text-sm font-medium">
        {current + 1} / {images.length}
      </div>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); go(-1) }}
        className="absolute left-3 md:left-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Previous image"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Image */}
      <div
        className="relative max-w-[90vw] max-h-[85vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.img
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            src={img.src}
            alt={img.alt}
            className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
            loading="lazy"
            draggable={false}
          />
        </AnimatePresence>
        {/* Caption */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          key={`caption-${current}`}
          className="mt-4 text-center"
        >
          <p className="text-white font-heading font-semibold">{img.label}</p>
          <p className="text-white/50 text-sm capitalize mt-0.5">{img.category}</p>
        </motion.div>
      </div>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); go(1) }}
        className="absolute right-3 md:right-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Next image"
      >
        <ChevronRight size={22} />
      </button>

      {/* Thumbnail strip */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4 overflow-x-auto scrollbar-hide">
        {images.map((image, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setDirection(i > current ? 1 : -1); setCurrent(i) }}
            aria-label={`View ${image.label}`}
            className={`flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden transition-all duration-200 ${
              i === current
                ? 'ring-2 ring-white scale-110'
                : 'opacity-50 hover:opacity-80'
            }`}
          >
            <img src={image.thumb} alt={image.alt} className="w-full h-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </motion.div>
  )
}
