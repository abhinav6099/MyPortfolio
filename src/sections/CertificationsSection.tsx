import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import SectionHeader from '../components/SectionHeader'
import { fadeInUp, staggerContainer } from '../animations/motionPresets'

const items = [
  {
    title: 'AWS Certification',
    description: (
      <>
        Validated knowledge of core AWS services, security, and cloud fundamentals.{' '}
        <a
          href="https://www.linkedin.com/posts/abhinav-upadhyay-5485772a2_aws-certification-activity-7241508005907709952-H7yz?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEkOBUgBE6dBrz8IRDjwCfAu5WdcgDsby24-H7yz"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 underline"
        >View on LinkedIn</a>
      </>
    ),
  },

  {
    title: 'Blockchain Technology Course',
    description: (
      <>
        Explored blockchain basics, smart contracts, consensus, and decentralization concepts.{' '}
        <a
          href="https://www.linkedin.com/posts/abhinav-upadhyay-5485772a2_empowering-my-career-with-blockchain-knowledge-activity-7241902095686127616-v8I9?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEkOBUgBE6dBrz8IRDjwCfAu5WdcgDsby24-v8I9"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 underline"
        >View on LinkedIn</a>
      </>
    ),
  },

  {
    title: 'Core and Advanced Java',
    description: 'In-depth training on Java fundamentals, OOP, collections, multithreading, and advanced APIs.',
  },
]

const CertificationsSection = () => {
  return (
    <section
      id="certifications"
      className="section-padding section-max-width"
    >
      <SectionHeader
        eyebrow="Certifications"
        title="Learning & credentials"
        subtitle="Courses and certifications that strengthen my foundations and keep me curious."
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
                <FiAward />
              </span>
              <span className="badge text-[10px] uppercase tracking-[0.18em]">
                Verified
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

export default CertificationsSection

