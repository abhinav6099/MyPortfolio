import { motion } from 'framer-motion'
import {
  SiDocker,
  SiGit,
  SiGithub,
  SiHtml5,
  SiMongodb,
  SiMysql,
  SiPython,
  SiSpringboot,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { fadeInUp, staggerContainer } from '../animations/motionPresets'
import SectionHeader from '../components/SectionHeader'
import SkillCard, { type Skill } from '../components/SkillCard'

const skills: Skill[] = [
  { name: 'Java', category: 'Programming', icon: FaJava },
  { name: 'Python', category: 'Programming', icon: SiPython },
  { name: 'Data Structures & Algorithms with Java', category: 'Core CS', icon: FaJava },
  { name: 'Machine Learning', category: 'AI/ML', icon: SiPython },
  { name: 'Deep Learning', category: 'AI/ML', icon: SiPython },
  { name: 'Natural Language Processing (NLP)', category: 'AI/ML', icon: SiPython },
  { name: 'Spring Boot', category: 'Framework', icon: SiSpringboot },
  { name: 'Spring AI', category: 'Framework', icon: SiSpringboot },
  { name: 'Hibernate', category: 'Framework', icon: SiSpringboot },
  { name: 'Microservices', category: 'Architecture', icon: SiSpringboot },
  { name: 'AWS', category: 'Cloud / Tools', icon: SiSpringboot },
  { name: 'MySQL', category: 'Database', icon: SiMysql },
  { name: 'MongoDB', category: 'Database', icon: SiMongodb },
  { name: 'Docker', category: 'Cloud / Tools', icon: SiDocker },
  { name: 'Git', category: 'Cloud / Tools', icon: SiGit },
  { name: 'GitHub', category: 'Cloud / Tools', icon: SiGithub },
  { name: 'HTML', category: 'Web Technologies', icon: SiHtml5 },
  { name: 'CSS', category: 'Web Technologies', icon: SiHtml5 },
]

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding section-max-width">
      <SectionHeader
        eyebrow="Skills"
        title="Technical toolkit"
        subtitle="A balance of strong Java & Python backend fundamentals, data structures & algorithms, machine learning, and modern web technologies."
      />

      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="glass-panel rounded-3xl p-5 sm:p-6"
      >
        <motion.ul
          variants={fadeInUp}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </motion.ul>
      </motion.div>
    </section>
  )
}

export default SkillsSection

