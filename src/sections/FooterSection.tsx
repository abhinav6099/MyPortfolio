import { FiGithub, FiLinkedin } from 'react-icons/fi'

const FooterSection = () => {
  return (
    <footer className="border-t border-white/5 bg-slate-950/80">
      <div className="section-max-width flex flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-10">
        <p>
          © {new Date().getFullYear()} Abhinav Upadhyay. Built with React, Vite, Tailwind CSS, and Framer Motion.
        </p>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/abhinav6099"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            title="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-slate-100 transition hover:bg-white/10"
          >
            <FiGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/abhinav-upadhyay-5485772a2"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-slate-100 transition hover:bg-white/10"
          >
            <FiLinkedin />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default FooterSection

