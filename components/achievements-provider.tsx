"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { AnimatePresence, motion } from "framer-motion"
import { achievements, type AchievementId, type Achievement } from "@/lib/content"

const STORAGE_KEY = "maliza-achievements"

type AchievementsContextValue = {
  unlocked: Set<AchievementId>
  unlock: (id: AchievementId) => void
  isUnlocked: (id: AchievementId) => boolean
  count: number
  total: number
}

const AchievementsContext = createContext<AchievementsContextValue | null>(null)

export function useAchievements() {
  const ctx = useContext(AchievementsContext)
  if (!ctx) throw new Error("useAchievements должен использоваться внутри AchievementsProvider")
  return ctx
}

export function AchievementsProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState<Set<AchievementId>>(new Set())
  const [toasts, setToasts] = useState<Achievement[]>([])
  const loadedRef = useRef(false)

  // Загрузка из localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const ids = JSON.parse(raw) as AchievementId[]
        setUnlocked(new Set(ids))
      }
    } catch {
      // игнорируем ошибки чтения
    }
    loadedRef.current = true
  }, [])

  // Сохранение в localStorage
  useEffect(() => {
    if (!loadedRef.current) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...unlocked]))
    } catch {
      // игнорируем ошибки записи
    }
  }, [unlocked])

  const showToast = useCallback((achievement: Achievement) => {
    setToasts((prev) => [...prev, achievement])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== achievement.id))
    }, 4200)
  }, [])

  const unlock = useCallback(
    (id: AchievementId) => {
      setUnlocked((prev) => {
        if (prev.has(id)) return prev
        const next = new Set(prev)
        next.add(id)

        const achievement = achievements.find((a) => a.id === id)
        if (achievement) showToast(achievement)

        // Проверяем "Королеву" — все, кроме самой королевы
        const others = achievements.filter((a) => a.id !== "queen").map((a) => a.id)
        const allOthers = others.every((oid) => next.has(oid))
        if (allOthers && !next.has("queen")) {
          next.add("queen")
          const queen = achievements.find((a) => a.id === "queen")
          if (queen) setTimeout(() => showToast(queen), 800)
        }

        return next
      })
    },
    [showToast],
  )

  const value = useMemo<AchievementsContextValue>(
    () => ({
      unlocked,
      unlock,
      isUnlocked: (id: AchievementId) => unlocked.has(id),
      count: unlocked.size,
      total: achievements.length,
    }),
    [unlocked, unlock],
  )

  return (
    <AchievementsContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-2 px-4">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="glass glow-ring pointer-events-auto flex items-center gap-3 rounded-2xl px-5 py-3 shadow-lg"
              role="status"
              aria-live="polite"
            >
              <span className="text-2xl" aria-hidden>
                {t.emoji}
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Достижение открыто
                </p>
                <p className="text-sm font-bold text-foreground">{t.title}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </AchievementsContext.Provider>
  )
}
