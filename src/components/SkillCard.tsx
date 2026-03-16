import { motion } from 'framer-motion'
import type { IconType } from 'react-icons'
import { fadeInUp } from '../animations/motionPresets'

export interface Skill {
  name: string
  category: string
  icon: IconType
}

interface SkillCardProps {
  skill: Skill
  index: number
}

const SkillCard = ({ skill, index }: SkillCardProps) => {
  return (
    <motion.li
      variants={fadeInUp}
      custom={index}
      whileHover={{ y: -6, scale: 1.02 }}
      className="card-hover card-border-gradient glass-panel relative flex flex-col gap-4 rounded-3xl p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-lg text-purple-300 shadow-[0_14px_35px_rgba(15,23,42,0.7)]">
          <skill.icon />
        </div>
        <span className="chip text-[10px]">{skill.category}</span>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-50">{skill.name}</h3>
        <p className="mt-1 text-xs text-slate-400">
          Continuously improving through projects, reading docs, and building real-world systems.
        </p>
      </div>
    </motion.li>
  )
}

export default SkillCard

