import { AnimatePresence, motion } from 'motion/react'
import { useUI } from '../context/UIContext'
import { EASE } from '../lib/motion'

export function Toast() {
  const { notice } = useUI()

  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[95] flex justify-center px-4"
    >
      <AnimatePresence>
        {notice && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="max-w-md border border-ivory/15 bg-espresso px-5 py-3 text-center text-sm text-ivory"
          >
            {notice}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
