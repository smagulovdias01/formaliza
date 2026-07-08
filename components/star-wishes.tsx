"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { starSecrets } from "@/lib/content"
import { Section } from "@/components/section"
import { useAchievements } from "@/components/achievements-provider"

export function StarWishes() {
  const { unlock } = useAchievements()
  const [active, setActive] = useState<number | null>(null)
  const [found, setFound] = useState<Set<number>>(new Set())

  // Стабильные позиции звёзд
  const stars = useMemo(
    () =>
      starSecrets.map((_, i) => ({
        top: 8 + Math.random() * 78,
        left: 5 + Math.random() * 88,
        size: 14 + Math.random() * 14,
        twinkle: 2 + Math.random() * 2.5,
        delay: Math.random() * 3,
      })),
    [],
  )

  const clickStar = (i: number) => {
    setActive(i)
    setFound((prev) => {
      const next = new Set(prev)
      next.add(i)
      if (next.size >= starSecrets.length) unlock("all-secrets")
      return next
    })
  }

  return (
    <Section id="stars" eyebrow="Звёздные желания" title="Загляни в наше ночное небо">
      <p className="mx-auto mb-8 max-w-xl text-center text-base text-muted-foreground text-pretty">
        Нажми на любую звезду — за каждой спрятано пожелание, комплимент, воспоминание или
        признание в любви. Найди их все! ✨
      </p>

      <div className="relative mx-auto h-96 w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-[oklch(0.24_0.05_285)] shadow-inner">
        {/* маленькие декоративные точки */}
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={`dot-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: 2,
              height: 2,
              opacity: 0.4,
            }}
            aria-hidden
          />
        ))}

        {stars.map((s, i) => (
          <button
            key={i}
            onClick={() => clickStar(i)}
            aria-label={`Звезда ${i + 1} с секретом`}
            className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-125 focus:scale-125 focus:outline-none"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              fontSize: `${s.size}px`,
              color: found.has(i) ? "#f7d774" : "#ffffff",
              animation: `twinkle ${s.twinkle}s ease-in-out ${s.delay}s infinite`,
              filter: "drop-shadow(0 0 6px rgba(255,255,255,0.8))",
            }}
          >
            ★
          </button>
        ))}

        <p className="absolute bottom-3 right-4 text-xs font-semibold text-white/70">
          Найдено звёзд: {found.size} / {starSecrets.length}
        </p>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-foreground/40 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              className="glass glow-ring relative w-full max-w-md rounded-3xl p-8 text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className="mb-3 text-4xl" aria-hidden>
                ⭐
              </p>
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">
                {starSecrets[active].type}
              </p>
              <p className="font-serif text-xl font-medium leading-relaxed text-foreground text-balance">
                {starSecrets[active].text}
              </p>
              <button
                onClick={() => setActive(null)}
                className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
              >
                Закрыть
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
