import { motion } from 'framer-motion'
import Hero         from '../components/home/Hero'
import Stats        from '../components/home/Stats'
import About        from '../components/home/About'
import Services     from '../components/home/Services'
import Testimonials from '../components/home/Testimonials'
import CTABanner    from '../components/home/CTABanner'
import { pageTransition } from '../utils/animations'

export default function Home() {
  return (
    <motion.div {...pageTransition}>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Testimonials />
      <CTABanner />
    </motion.div>
  )
}
