import { motion } from 'framer-motion'

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950">
      <div className="relative flex items-center gap-4">
        <motion.div
          className="h-12 w-12 rounded-3xl bg-gradient-to-br from-purple-500 via-fuchsia-500 to-sky-500 shadow-[0_20px_60px_rgba(129,140,248,0.8)]"
          animate={{
            borderRadius: ['1.75rem', '2.5rem', '1.5rem', '1.75rem'],
            rotate: [0, 10, -6, 0],
          }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-slate-400">
            Crafting portfolio
          </p>
          <motion.p
            className="text-sm font-medium text-slate-100"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 1, repeatType: 'reverse' }}
          >
            Abhinav Upadhyay
          </motion.p>
        </div>
      </div>
    </div>
  )
}

export default Loader

