"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { surpriseMessages } from "@/lib/content"
import { Section } from "@/components/section"
import { useAchievements } from "@/components/achievements-provider"
import { celebrate } from "@/lib/celebrate"

export function SurpriseBox() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState("")
  const { unlock } = useAchievements()

  const openBox = () => {
    const msg = surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)]
    setMessage(msg)
    setOpen(true)
    unlock("gift-found")
    celebrate()
  }

  const reset = () => setOpen(false)

  return (
    <Section id="surprise" eyebrow="Коробка-сюрприз" title="Нажми и открой свой подарок">
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <div className="relative flex h-64 w-full items-center justify-center">
          {/* Разлетающиеся сердечки */}
          <AnimatePresence>
            {open &&
              Array.from({ length: 10 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-2xl text-primary"
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.2, 0.8],
                    x: Math.cos((i / 10) * Math.PI * 2) * 140,
                    y: Math.sin((i / 10) * Math.PI * 2) * 140 - 20,
                  }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                  aria-hidden
                >
                  ❤
                </motion.span>
              ))}
          </AnimatePresence>

          <motion.button
            onClick={open ? reset : openBox}
            className="glow-ring relative flex h-40 w-40 items-center justify-center rounded-3xl bg-primary text-6xl text-primary-foreground"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            animate={open ? { rotate: [0, -6, 6, 0] } : {}}
            aria-label={open ? "Закрыть коробку" : "Открыть коробку-сюрприз"}
          >
            <motion.span
              animate={{ y: open ? -8 : 0, rotate: open ? -12 : 0 }}
              transition={{ type: "spring" }}
              aria-hidden
            >
              {open ? "🎉" : "🎁"}
            </motion.span>
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          {open && (
            <motion.div
              key={message}
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 220 }}
              className="glass glow-ring mt-2 max-w-md rounded-3xl px-7 py-5 text-center"
            >
              <p className="font-serif text-xl font-medium leading-relaxed text-foreground text-balance">
                {message}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-6 text-sm font-semibold text-muted-foreground">
          {open ? "Нажми ещё раз, чтобы получить новый сюрприз ✨" : "Внутри тебя ждёт тёплое сообщение"}
        </p>
      </div>
    </Section>
  )
}
