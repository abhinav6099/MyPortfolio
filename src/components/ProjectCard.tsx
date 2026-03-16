import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { fadeInUp } from '../animations/motionPresets'

export interface Project {
  title: string
  description: string
  tech: string[]
  github?: string
}

interface ProjectCardProps {
  project: Project
  index: number
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.article
      variants={fadeInUp}
      custom={index}
      whileHover={{ y: -6 }}
      className="card-hover card-border-gradient glass-panel relative flex flex-col justify-between rounded-3xl p-5 sm:p-6"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-50">
            {project.title}
          </h3>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-xs text-slate-300">
            <FiArrowUpRight />
          </span>
        </div>
        <p className="text-sm text-slate-400">{project.description}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap gap-1.5">
          {project.tech.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-slate-200"
            >
              {tag}
            </li>
          ))}
        </ul>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="animated-underline inline-flex items-center gap-1 text-xs font-medium text-slate-100 hover:text-slate-50"
          >
            <FiGithub className="text-sm" />
            <span>View on GitHub</span>
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default ProjectCard

