"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/section"
import { useAchievements } from "@/components/achievements-provider"
import { celebrate } from "@/lib/celebrate"

export function LoveMeter() {
  const { unlock } = useAchievements()

  return (
    <Section id="love-meter" eyebrow="Измеритель любви" title="Насколько сильно я тебя люблю?">
      <div className="glass glow-ring mx-auto flex max-w-2xl flex-col items-center rounded-3xl p-10 text-center">
        <button
          onClick={() => {
            unlock("first-heart")
            celebrate()
          }}
          aria-label="Сердце любви, нажми на него"
          className="text-8xl animate-heartbeat text-primary transition-transform hover:scale-110 active:scale-95 md:text-9xl"
        >
          ❤
        </button>

        <p className="mt-6 font-serif text-2xl font-bold text-foreground md:text-3xl">
          Моя любовь к тебе
        </p>

        <div className="mt-6 h-5 w-full max-w-md overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="relative h-full rounded-full bg-primary"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          />
        </div>

        <motion.p
          className="mt-4 font-serif text-5xl font-bold text-primary text-glow"
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.4, type: "spring", stiffness: 200 }}
        >
          ∞ %
        </motion.p>
        <p className="mt-2 text-base text-muted-foreground text-pretty">
          Бесконечно. И с каждым днём всё сильнее.
        </p>
      </div>
    </Section>
  )
}
