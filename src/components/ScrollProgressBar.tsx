import { motion, useScroll } from 'framer-motion'

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left bg-gradient-to-r from-purple-500 via-fuchsia-500 to-sky-500"
      style={{ scaleX: scrollYProgress }}
    />
  )
}

export default ScrollProgressBar

