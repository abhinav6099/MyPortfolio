import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import { fadeInUp, staggerContainer } from '../animations/motionPresets'

const AboutSection = () => {
  return (
    <section id="about" className="section-padding section-max-width">
      <SectionHeader
        eyebrow="About"
        title="Who is Abhinav?"
        subtitle="Computer Science undergraduate passionate about building reliable systems and learning by doing."
      />

      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1.4fr)]"
      >
        <motion.div
          variants={fadeInUp}
          className="glass-panel rounded-3xl p-5 sm:p-6"
        >
          <p className="text-sm text-slate-300">
            I&apos;m Abhinav Upadhyay, a{' '}
            <span className="font-semibold text-slate-100">
              B.Tech student in Artificial Intelligence and Machine Learning
            </span>{' '}
            at Acropolis Institute of Technology and Research (2023–2027).
          </p>
          <p className="mt-3 text-sm text-slate-300">
            I enjoy working with{' '}
            <span className="font-semibold text-slate-100">
              Java, Python, Spring Boot, and modern web technologies
            </span>
            , and I&apos;m especially interested in how AI and machine learning can improve
            developer productivity and user experiences.
          </p>
          <p className="mt-3 text-sm text-slate-300">
            My focus is on{' '}
            <span className="font-semibold text-slate-100">
              building scalable, maintainable systems
            </span>{' '}
            with clean abstractions, and translating complex problems into
            intuitive, minimal UIs.
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="glass-panel rounded-3xl p-5 sm:p-6 text-sm text-slate-300"
        >
          <ul className="grid gap-4">
            <li className="grid grid-cols-[9.5rem_1fr] items-start gap-4">
            <span className="pt-0.5 text-slate-400">Strengths</span>
            <span className="min-w-0 text-right font-medium text-slate-100">
              Java • Data Structures & Algorithms • Backend Design • Clean Code
            </span>
          </li>
            <li className="grid grid-cols-[9.5rem_1fr] items-start gap-4">
            <span className="pt-0.5 text-slate-400">Interests</span>
            <span className="min-w-0 text-right font-medium text-slate-100">
              AI/ML • Distributed Systems • Dev Tools
            </span>
          </li>
            <li className="grid grid-cols-[9.5rem_1fr] items-start gap-4">
            <span className="pt-0.5 text-slate-400">Academic Details</span>
            <span className="min-w-0 text-right font-medium text-slate-100">CGPA: 7.0</span>
          </li>
            <li className="grid grid-cols-[9.5rem_1fr] items-start gap-4">
            <span className="pt-0.5 text-slate-400">Mindset</span>
            <span className="min-w-0 text-right font-medium text-slate-100">
              Learn by building, iterate fast, ship thoughtfully.
            </span>
          </li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default AboutSection

