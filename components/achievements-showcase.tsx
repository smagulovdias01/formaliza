"use client"

import { motion } from "framer-motion"
import { achievements } from "@/lib/content"
import { Section } from "@/components/section"
import { useAchievements } from "@/components/achievements-provider"

export function AchievementsShowcase() {
  const { isUnlocked, count, total } = useAchievements()

  return (
    <Section id="achievements" eyebrow="Достижения" title="Собери коллекцию нашей любви">
      <div className="mx-auto mb-8 max-w-md text-center">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">
          Открыто {count} из {total}
        </p>
        <div className="h-3 w-full overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${(count / total) * 100}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const unlocked = isUnlocked(a.id)
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`flex items-center gap-4 rounded-2xl border p-4 transition-all ${
                unlocked
                  ? "glass glow-ring border-transparent"
                  : "border-border bg-card/40 opacity-70"
              }`}
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl ${
                  unlocked ? "bg-primary/15" : "bg-muted"
                }`}
              >
                <span aria-hidden className={unlocked ? "" : "grayscale"}>
                  {unlocked ? a.emoji : "🔒"}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-foreground">{a.title}</h3>
                <p className="text-sm leading-snug text-muted-foreground text-pretty">
                  {unlocked ? a.description : "Ещё не открыто"}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
