import { type MouseEvent, useState } from 'react'
import { motion, useMotionValue } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi'
import { fadeInDown } from '../animations/motionPresets'

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

interface NavbarProps {
  theme: 'dark' | 'light'
  toggleTheme: () => void
}

const Navbar = ({ theme, toggleTheme }: NavbarProps) => {
  const [open, setOpen] = useState(false)
  const glowX = useMotionValue(0)
  const [hoveringNav, setHoveringNav] = useState(false)
  const isLight = theme === 'light'

  const handleNavMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isLight) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    glowX.set(x - rect.width / 2)
    setHoveringNav(true)
  }

  const handleNavMouseLeave = () => {
    setHoveringNav(false)
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top: y, behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <motion.header
      variants={fadeInDown}
      initial="hidden"
      animate="visible"
      className="fixed inset-x-0 top-0 z-30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div
          className={`relative mt-4 flex items-center justify-between overflow-hidden rounded-full px-4 py-2.5 text-sm backdrop-blur-2xl transition-colors transition-shadow
          ${
            isLight
              ? 'border border-slate-200/80 bg-gradient-to-r from-slate-100 via-sky-100/80 to-purple-100/80 text-slate-800 shadow-[0_18px_60px_rgba(148,163,184,0.7)]'
              : 'border border-white/10 bg-slate-950/70 text-slate-100 shadow-[0_18px_60px_rgba(15,23,42,0.9)]'
          }`}
          onMouseMove={handleNavMouseMove}
          onMouseLeave={handleNavMouseLeave}
        >
          {isLight && (
            <motion.div
              style={{ x: glowX }}
              animate={{ opacity: hoveringNav ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28, mass: 0.4 }}
              className="pointer-events-none absolute inset-y-1 left-0 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.55),transparent_65%)] blur-2xl"
            />
          )}
          <button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2 rounded-full px-2 py-1 text-xs font-semibold uppercase tracking-[0.25em]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-purple-500 to-sky-400" />
            <span className={isLight ? 'text-slate-700' : 'text-slate-300'}>ABHINAV</span>
          </button>

          <nav className="hidden items-center gap-6 md:flex">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={`text-xs font-medium transition-colors ${
                  isLight
                    ? 'text-slate-700 hover:text-slate-900'
                    : 'text-slate-300 hover:text-slate-50'
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            {/** shared styles for circular icon buttons */}
            {/** theme-specific classes are resolved in-place to keep things simple */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs backdrop-blur-lg transition
              ${
                isLight
                  ? 'border border-slate-300 bg-white/80 text-slate-800 hover:border-slate-400 hover:bg-white'
                  : 'border border-white/10 bg-white/5 text-slate-100 hover:border-white/30 hover:bg-white/10'
              }`}
            >
              {theme === 'dark' ? <FiMoon /> : <FiSun />}
            </button>

            <a
              href="https://github.com/abhinav6099"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              title="GitHub"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs backdrop-blur-lg transition
              ${
                isLight
                  ? 'border border-slate-300 bg-white/80 text-slate-800 hover:border-slate-400 hover:bg-white'
                  : 'border border-white/10 bg-white/5 text-slate-100 hover:border-white/30 hover:bg-white/10'
              }`}
            >
              <FiGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/abhinav-upadhyay-5485772a2"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs backdrop-blur-lg transition
              ${
                isLight
                  ? 'border border-slate-300 bg-white/80 text-slate-800 hover:border-slate-400 hover:bg-white'
                  : 'border border-white/10 bg-white/5 text-slate-100 hover:border-white/30 hover:bg-white/10'
              }`}
            >
              <FiLinkedin />
            </a>

            <button
              className={`ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full text-xs backdrop-blur-lg transition md:hidden
              ${
                isLight
                  ? 'border border-slate-300 bg-white/80 text-slate-800 hover:border-slate-400 hover:bg-white'
                  : 'border border-white/10 bg-white/5 text-slate-100 hover:border-white/30 hover:bg-white/10'
              }`}
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`mt-2 flex flex-col gap-1 rounded-3xl border p-3 text-sm shadow-[0_18px_60px_rgba(15,23,42,1)] backdrop-blur-2xl md:hidden
            ${
              isLight
                ? 'border-slate-200/80 bg-white/95 text-slate-900'
                : 'border-white/10 bg-slate-950/95 text-slate-200'
            }`}
          >
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={`rounded-2xl px-3 py-2 text-left text-xs font-medium ${
                  isLight
                    ? 'text-slate-800 hover:bg-slate-100/80'
                    : 'text-slate-200 hover:bg-slate-800/80'
                }`}
              >
                {section.label}
              </button>
            ))}
          </motion.nav>
        )}
      </div>
    </motion.header>
  )
}

export default Navbar

