"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { NAME } from "@/lib/content"

export function LoadingScreen() {
  const [done, setDone] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start = Date.now()
    const total = 2600
    const tick = setInterval(() => {
      const p = Math.min(100, Math.round(((Date.now() - start) / total) * 100))
      setProgress(p)
      if (p >= 100) {
        clearInterval(tick)
        setTimeout(() => setDone(true), 400)
      }
    }, 40)
    return () => clearInterval(tick)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="text-7xl animate-heartbeat text-primary"
            aria-hidden
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            ❤
          </motion.div>
          <motion.h1
            className="mt-6 font-serif text-2xl font-bold text-foreground text-balance text-center px-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Готовим кое-что особенное для {NAME}…
          </motion.h1>
          <div className="mt-8 h-2 w-56 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-sm font-semibold text-muted-foreground">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
