import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import SectionHeader from '../components/SectionHeader'
import { fadeInUp, staggerContainer } from '../animations/motionPresets'

const items = [
  {
    title: 'Achievement 1',
    description: (
      <>National level tech uttsav winner organised by acropolis institute of technology and research.{' '}
        <a
          href="https://www.linkedin.com/posts/abhinav-upadhyay-5485772a2_ai-machinelearning-hackathon-activity-7376614207263244288-Qp4H?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEkOBUgBE6dBrz8IRDjwCfAu5WdcgDsby24-Qp4H"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 underline"
        >
          View on LinkedIn
        </a>
      </>
    ),
  },
  {
    title: 'Achievement 2',
    description: 'Description of the second achievement.',
  },
  {
    title: 'Achievement 3',
    description: 'Description of the third achievement.',
  },
]

const AchievementSection = () => {
  return (
    <section
      id="achievements"
      className="section-padding section-max-width"
    >
      <SectionHeader
        eyebrow="Achievements"
        title="Milestones & accomplishments"
        subtitle="Key achievements that highlight my journey and growth."
      />

      <motion.ul
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="grid gap-4 md:grid-cols-3"
      >
        {items.map((item, index) => (
          <motion.li
            key={item.title}
            variants={fadeInUp}
            custom={index}
            className="glass-panel card-hover flex flex-col gap-3 rounded-3xl p-5 sm:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm text-amber-300">
                <FiStar />
              </span>
              <span className="badge text-[10px] uppercase tracking-[0.18em]">
                Achieved
              </span>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-50">
                {item.title}
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                {item.description}
              </p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}

export default AchievementSection