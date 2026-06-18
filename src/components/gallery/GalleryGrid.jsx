import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import { GALLERY_IMAGES } from '../../utils/constants'
import Lightbox from './Lightbox'
import { staggerContainer, fadeUp } from '../../utils/animations'

const CATEGORIES = ['all', 'clinic', 'procedures', 'team', 'equipment']

function SkeletonCard() {
  return (
    <div className="skeleton aspect-[4/3] rounded-2xl" />
  )
}

function GalleryCard({ image, index, onClick }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.article
      variants={fadeUp}
      layout
      whileHover="hover"
      className="relative group overflow-hidden rounded-2xl cursor-pointer bg-slate-100 aspect-[4/3] shadow-card"
      onClick={() => onClick(index)}
      tabIndex={0}
      role="button"
      aria-label={`View ${image.alt}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick(index)}
    >
      {!loaded && <div className="absolute inset-0 skeleton" />}
      <img
        src={image.thumb}
        alt={image.alt}
        className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
      />
      {/* Hover overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        variants={{ hover: { opacity: 1 } }}
        className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/30 to-transparent flex flex-col justify-end p-4"
      >
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          variants={{ hover: { y: 0, opacity: 1, transition: { duration: 0.25 } } }}
          className="flex items-end justify-between"
        >
          <div>
            <span className="inline-flex items-center bg-white/20 text-white text-xs font-semibold rounded-full px-2.5 py-0.5 mb-1.5 capitalize">
              {image.category}
            </span>
            <p className="text-white font-heading font-semibold text-sm">{image.label}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center flex-shrink-0">
            <ZoomIn size={16} className="text-white" />
          </div>
        </motion.div>
      </motion.div>
    </motion.article>
  )
}

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filtered = activeCategory === 'all'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory)

  const openLightbox  = useCallback((i) => setLightboxIndex(i),    [])
  const closeLightbox = useCallback(()  => setLightboxIndex(null), [])

  return (
    <>
      {/* Category filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap justify-center gap-2 mb-10"
        role="tablist"
        aria-label="Gallery filter"
      >
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 capitalize ${
              activeCategory === cat
                ? 'bg-primary-600 text-white shadow-glow'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-600'
            }`}
          >
            {cat === 'all' ? 'All Photos' : cat}
          </button>
        ))}
      </motion.div>

      {/* Grid */}
      <motion.div
        layout
        variants={staggerContainer(0.07)}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((image, i) => (
            <motion.div
              key={image.src}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{    opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
            >
              <GalleryCard image={image} index={i} onClick={openLightbox} />
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full text-center py-16 text-slate-400"
          >
            <p className="font-heading text-lg">No images in this category</p>
          </motion.div>
        )}
      </motion.div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          startIndex={lightboxIndex}
          onClose={closeLightbox}
        />
      )}
    </>
  )
}
