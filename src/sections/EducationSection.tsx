import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import { fadeInUp } from '../animations/motionPresets'

const EducationSection = () => {
  return (
    <section id="education" className="section-padding section-max-width">
      <SectionHeader
        eyebrow="Education"
        title="Academic journey"
        subtitle="Grounded in Artificial Intelligence and Machine Learning, with a strong foundation in core CS."
      />

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        className="glass-panel card-hover flex items-center justify-between rounded-3xl p-5 sm:p-6"
      >
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-purple-400">
            2023 – 2027
          </p>
          <h3 className="mt-2 text-base font-semibold text-slate-50">
            B.Tech in Artificial Intelligence and Machine Learning
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Acropolis Institute of Technology and Research
          </p>
          <p className="mt-1 text-sm text-slate-300">CGPA: 7.0</p>
        </div>
        <div className="hidden text-right text-xs text-slate-400 sm:block">
          <p>Focus: AI/ML, Data Structures & Algorithms, Software Engineering</p>
          <p className="mt-1">
            Building a solid foundation to design scalable, intelligent systems.
          </p>
        </div>
      </motion.div>
    </section>
  )
}

export default EducationSection

