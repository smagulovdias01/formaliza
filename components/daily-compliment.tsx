"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { compliments } from "@/lib/content"
import { Section } from "@/components/section"
import { useAchievements } from "@/components/achievements-provider"

export function DailyCompliment() {
  const [current, setCurrent] = useState<string | null>(null)
  const [seen, setSeen] = useState(0)
  const [key, setKey] = useState(0)
  const { unlock } = useAchievements()

  const getCompliment = () => {
    let next = current
    // Не повторять один и тот же дважды подряд
    while (next === current) {
      next = compliments[Math.floor(Math.random() * compliments.length)]
    }
    setCurrent(next)
    setSeen((s) => s + 1)
    setKey((k) => k + 1)
    unlock("beloved-girl")
  }

  return (
    <Section id="compliment" eyebrow="Комплимент дня" title="Один клик — и капелька нежности">
      <div className="glass glow-ring mx-auto flex max-w-2xl flex-col items-center rounded-3xl p-8 text-center md:p-12">
        <div className="flex min-h-28 items-center justify-center">
          <AnimatePresence mode="wait">
            {current ? (
              <motion.p
                key={key}
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="font-serif text-2xl font-medium leading-relaxed text-foreground text-balance md:text-3xl"
              >
                {current}
              </motion.p>
            ) : (
              <motion.p
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-lg text-muted-foreground text-pretty"
              >
                Нажми на кнопку и узнай, какая ты особенная 🌸
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <button
          onClick={getCompliment}
          className="glow-ring mt-8 rounded-full bg-primary px-8 py-3.5 text-base font-bold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
        >
          Получить комплимент ❤️
        </button>

        {seen > 0 && (
          <p className="mt-4 text-sm font-semibold text-muted-foreground">
            Комплиментов получено: {seen} из {compliments.length}
          </p>
        )}
      </div>
    </Section>
  )
}
