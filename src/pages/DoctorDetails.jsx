import { motion } from 'framer-motion'
import { useEffect } from 'react'
import DoctorHero from '../components/doctor/DoctorHero'
import Education  from '../components/doctor/Education'
import Timeline   from '../components/doctor/Timeline'
import Skills     from '../components/doctor/Skills'
import CTABanner  from '../components/home/CTABanner'
import { pageTransition } from '../utils/animations'

export default function DoctorDetails() {
  useEffect(() => {
    document.title = 'Dr. Balaji Govindarajan – Profile | Rajan\'s Bone & Joint Clinic'
  }, [])

  return (
    <motion.div {...pageTransition}>
      <DoctorHero />
      <Education />
      <Timeline />
      <Skills />
      <CTABanner />
    </motion.div>
  )
}
