import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

const AnimatedCursor = () => {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  const springX = useSpring(x, { stiffness: 350, damping: 40, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 350, damping: 40, mass: 0.6 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX - 16)
      y.set(e.clientY - 16)
    }

    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 hidden lg:block"
      style={{ x: springX, y: springY }}
    >
      <div className="h-8 w-8 rounded-full border border-purple-400/60 bg-purple-500/10 shadow-[0_0_40px_rgba(168,85,247,0.75)] backdrop-blur-md" />
    </motion.div>
  )
}

export default AnimatedCursor

