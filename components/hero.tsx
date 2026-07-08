"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { NAME } from "@/lib/content"
import { useAchievements } from "@/components/achievements-provider"
import { celebrateBurst } from "@/lib/celebrate"

export function Hero() {
  const [open, setOpen] = useState(false)
  const { unlock } = useAchievements()

  const openLetter = () => {
    setOpen(true)
    unlock("love-letter")
    celebrateBurst()
  }

  return (
    <header className="relative flex min-h-[92vh] flex-col items-center justify-center px-5 py-20 text-center">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-primary"
      >
        Создано с любовью — от Диаса
      </motion.p>

      <motion.div
        className="mb-6 text-6xl animate-heartbeat text-primary md:text-7xl"
        aria-hidden
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      >
        ❤
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="font-serif text-5xl font-bold leading-tight text-foreground text-balance text-glow md:text-7xl"
      >
        Для тебя, {NAME}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl"
      >
        Этот маленький мир я создал только для одной девушки — самой нежной, доброй и
        любимой. Здесь каждая деталь напоминает о том, как сильно я тебя люблю.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
      >
        <button
          onClick={openLetter}
          className="glow-ring rounded-full bg-primary px-8 py-3.5 text-base font-bold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
        >
          Открыть любовное письмо 💌
        </button>
        <a
          href="#compliment"
          className="rounded-full border border-border bg-card/60 px-8 py-3.5 text-base font-bold text-foreground backdrop-blur transition-transform hover:scale-105 active:scale-95"
        >
          Начать путешествие ↓
        </a>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-foreground/40 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Любовное письмо"
              className="glass glow-ring relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl p-8 text-left"
              initial={{ scale: 0.85, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpen(false)}
                aria-label="Закрыть письмо"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-accent"
              >
                ✕
              </button>
              <p className="mb-4 text-center text-4xl" aria-hidden>
                💌
              </p>
              <h3 className="mb-4 text-center font-serif text-2xl font-bold text-foreground">
                Моя любимая {NAME}
              </h3>
              <div className="space-y-4 text-base leading-relaxed text-foreground/90">
                <p>
                  Каждый раз, когда я думаю о тебе, моё сердце начинает биться чаще. Ты — та
                  единственная, кто делает мою жизнь по-настоящему яркой и полной смысла.
                </p>
                <p>
                  Спасибо за твою нежность, за твою улыбку, за то, что ты просто есть. Рядом с
                  тобой я чувствую себя самым счастливым человеком на свете.
                </p>
                <p>
                  Я хочу дарить тебе тепло каждый день, поддерживать твои мечты и быть рядом
                  всегда — в радости и в трудностях.
                </p>
                <p className="font-serif text-lg font-semibold text-primary">
                  Я люблю тебя больше всего на свете. Навсегда твой. ❤️
                </p>
                <p className="pt-2 text-right font-serif text-lg font-semibold text-foreground">
                  С любовью, твой Диас
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
