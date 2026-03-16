import { motion } from 'framer-motion'
import { FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { fadeInUp, staggerContainer } from '../animations/motionPresets'
import HeroPortraitCard from '../components/HeroPortraitCard'

const roles = [
  'Computer Science Undergraduate',
  'Java Developer',
  'AI/ML Enthusiast',
]

const useTypingText = (texts: string[], speed = 80, pause = 1500) => {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    let timeout: number
    const current = texts[index]

    if (displayed.length < current.length) {
      timeout = window.setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1))
      }, speed)
    } else {
      timeout = window.setTimeout(() => {
        setDisplayed('')
        setIndex((prev) => (prev + 1) % texts.length)
      }, pause)
    }

    return () => window.clearTimeout(timeout)
  }, [displayed, index, texts, speed, pause])

  return displayed
}

import { useEffect, useState } from 'react'

const HeroSection = () => {
  const typingText = useTypingText(roles)

  const scrollToProjects = () => {
    const el = document.getElementById('projects')
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="section-padding section-max-width flex min-h-[90vh] flex-col justify-center pt-28"
    >
      <div className="page-gradient-bg">
        <div className="gradient-blob gradient-blob--purple -left-40 top-10 h-72 w-72" />
        <div className="gradient-blob gradient-blob--blue right-0 top-40 h-80 w-80" />
        <div className="gradient-blob gradient-blob--pink -bottom-32 left-1/3 h-96 w-96" />
      </div>

      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        animate="visible"
        className="relative grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center"
      >
        <div className="space-y-6">
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200 backdrop-blur-xl">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
            <span className="uppercase tracking-[0.25em] text-[11px]">
              Open to SDE / Java & AI roles
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-balance text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl lg:text-6xl"
          >
            Abhinav{' '}
            <span className="text-gradient">
              Upadhyay
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-sm font-medium uppercase tracking-[0.3em] text-slate-400"
          >
            {typingText || roles[0]}
            <span className="ml-1 inline-block h-4 w-[2px] animate-pulse rounded-full bg-purple-400 align-middle" />
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="max-w-xl text-sm sm:text-base text-slate-300"
          >
            I&apos;m a Computer Science undergraduate focused on building{' '}
            <span className="font-semibold text-slate-100">
              scalable backend systems
            </span>{' '}
            and{' '}
            <span className="font-semibold text-slate-100">
              human-centered interfaces
            </span>
            . I love solving hard problems with clean architecture, Java, and AI/ML.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center gap-3"
          >
            <button onClick={scrollToProjects} className="btn-primary">
              <span>View Projects</span>
            </button>
            <a
              href="/Abhinav_Upadhyay_Resume.pdf"
              className="btn-secondary"
              download
            >
              <FiDownload className="text-sm" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center gap-4 text-xs text-slate-400"
          >
            <div className="flex items-center gap-2">
              <FiMail className="text-slate-300" />
              <span>uabhinav450@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/abhinav6099"
                target="_blank"
                rel="noreferrer noopener"
                className="animated-underline inline-flex items-center gap-1 text-slate-200"
              >
                <FiGithub />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/abhinav-upadhyay-5485772a2"
                target="_blank"
                rel="noreferrer noopener"
                className="animated-underline inline-flex items-center gap-1 text-slate-200"
              >
                <FiLinkedin />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div variants={fadeInUp}>
          <HeroPortraitCard />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection

