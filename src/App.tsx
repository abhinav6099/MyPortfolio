import { useEffect, useState } from 'react'
import AnimatedCursor from './components/AnimatedCursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import ScrollProgressBar from './components/ScrollProgressBar'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import SkillsSection from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import EducationSection from './sections/EducationSection'
import CertificationsSection from './sections/CertificationsSection'
import AchievementSection from './sections/AchievementSection'
import ContactSection from './sections/ContactSection'
import FooterSection from './sections/FooterSection'

type Theme = 'dark' | 'light'

const App = () => {
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const stored = window.localStorage.getItem('theme') as Theme | null
    if (stored) {
      setTheme(stored)
      document.documentElement.classList.toggle('dark', stored === 'dark')
    } else {
      document.documentElement.classList.add('dark')
    }
    const timer = window.setTimeout(() => setLoading(false), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark'
      document.documentElement.classList.toggle('dark', next === 'dark')
      window.localStorage.setItem('theme', next)
      return next
    })
  }

  const themeClass = theme === 'dark' ? 'theme-dark' : 'theme-light'

  return (
    <div className={`page-shell ${themeClass}`}>
      {loading && <Loader />}
      <AnimatedCursor />
      <ScrollProgressBar />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="relative">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CertificationsSection />
        <AchievementSection />
        <ContactSection />
      </main>

      <FooterSection />
    </div>
  )
}

export default App

