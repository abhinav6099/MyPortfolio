import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import profileImg from '../assets/profile.png'

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

const HeroPortraitCard = () => {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const rotX = useTransform(my, [-0.5, 0.5], [10, -10])
  const rotY = useTransform(mx, [-0.5, 0.5], [-10, 10])

  const rotateX = useSpring(rotX, { stiffness: 240, damping: 22, mass: 0.4 })
  const rotateY = useSpring(rotY, { stiffness: 240, damping: 22, mass: 0.4 })

  const handleMove: React.MouseEventHandler<HTMLDivElement> = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    mx.set(clamp(px, -0.5, 0.5))
    my.set(clamp(py, -0.5, 0.5))
  }

  const handleLeave: React.MouseEventHandler<HTMLDivElement> = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="portrait-shell card-border-gradient glass-panel relative mx-auto w-full max-w-xs overflow-hidden rounded-[2.25rem] border border-white/15 bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-slate-900/80 p-6"
    >
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div
        className="relative flex h-full flex-col justify-between"
        style={{ transform: 'translateZ(0)' }}
      >
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span className="chip">Java • DSA • AI/ML</span>
          <span className="badge text-[10px] uppercase tracking-[0.18em]">
            Portfolio
          </span>
        </div>

        <div
          className="relative mx-auto mt-5 w-full max-w-[14.5rem] overflow-hidden rounded-3xl border border-white/15 bg-slate-950/30 shadow-[0_28px_80px_rgba(15,23,42,0.95)]"
          style={{ transform: 'translateZ(34px)' }}
        >
          <img
            src={profileImg}
            alt="Abhinav Upadhyay"
            className="h-full w-full object-cover object-[50%_12%] saturate-110 contrast-105"
            loading="eager"
            decoding="async"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(circle_at_35%_20%,rgba(168,85,247,0.35),transparent_45%),radial-gradient(circle_at_75%_60%,rgba(34,211,238,0.25),transparent_55%)]" />
        </div>

        <div className="mt-5 space-y-2" style={{ transform: 'translateZ(22px)' }}>
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-400">
            Abhinav Upadhyay
          </p>
          <p className="text-sm font-medium text-slate-50">
            Java Developer • AI/ML Enthusiast
          </p>
          <p className="text-xs text-slate-400">
            Based in Indore, India • Open to internships and projects
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default HeroPortraitCard

