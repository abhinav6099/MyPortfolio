import { motion } from 'framer-motion'
import { fadeInUp } from '../animations/motionPresets'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
}

const SectionHeader = ({ eyebrow, title, subtitle }: SectionHeaderProps) => {
  return (
    <motion.header
      variants={fadeInUp}
      className="mb-10 flex flex-col gap-2 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <p className="section-title">{eyebrow}</p>
        <h2 className="section-heading">{title}</h2>
      </div>
      {subtitle && (
        <p className="section-subtitle max-w-xl">{subtitle}</p>
      )}
    </motion.header>
  )
}

export default SectionHeader

