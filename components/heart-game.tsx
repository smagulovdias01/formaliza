"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Section } from "@/components/section"
import { useAchievements } from "@/components/achievements-provider"
import { celebrate } from "@/lib/celebrate"

type Heart = { id: number; top: number; left: number }
const GAME_TIME = 20
const GOAL = 10

export function HeartGame() {
  const { unlock } = useAchievements()
  const [state, setState] = useState<"idle" | "playing" | "won" | "lost">("idle")
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(GAME_TIME)
  const [hearts, setHearts] = useState<Heart[]>([])
  const idRef = useRef(0)

  const spawn = useCallback(() => {
    idRef.current += 1
    const heart: Heart = {
      id: idRef.current,
      top: 12 + Math.random() * 72,
      left: 6 + Math.random() * 84,
    }
    setHearts((prev) => [...prev, heart])
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== heart.id))
    }, 1300)
  }, [])

  useEffect(() => {
    if (state !== "playing") return
    const spawner = setInterval(spawn, 700)
    const timer = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          clearInterval(timer)
          clearInterval(spawner)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => {
      clearInterval(spawner)
      clearInterval(timer)
    }
  }, [state, spawn])

  useEffect(() => {
    if (state === "playing" && time === 0) {
      setHearts([])
      if (score >= GOAL) {
        setState("won")
        unlock("first-win")
        celebrate()
      } else {
        setState("lost")
      }
    }
  }, [time, state, score, unlock])

  const start = () => {
    setScore(0)
    setTime(GAME_TIME)
    setHearts([])
    setState("playing")
  }

  const catchHeart = (id: number) => {
    unlock("first-heart")
    setScore((s) => s + 1)
    setHearts((prev) => prev.filter((h) => h.id !== id))
  }

  return (
    <Section id="game" eyebrow="Игра сердечек" title="Поймай сердечки любви">
      <p className="mx-auto mb-6 max-w-xl text-center text-base text-muted-foreground text-pretty">
        Успей поймать {GOAL} сердечек за {GAME_TIME} секунд и выиграй маленький приз! 🎮
      </p>

      <div className="glass glow-ring mx-auto max-w-3xl rounded-3xl p-4 md:p-6">
        <div className="mb-4 flex items-center justify-between px-2">
          <span className="rounded-full bg-secondary px-4 py-1.5 text-sm font-bold text-secondary-foreground">
            Счёт: {score}
          </span>
          <span className="rounded-full bg-secondary px-4 py-1.5 text-sm font-bold text-secondary-foreground">
            Время: {time}с
          </span>
        </div>

        <div className="relative h-80 w-full overflow-hidden rounded-2xl bg-accent/40">
          <AnimatePresence>
            {state === "playing" &&
              hearts.map((h) => (
                <motion.button
                  key={h.id}
                  onClick={() => catchHeart(h.id)}
                  className="absolute text-3xl"
                  style={{ top: `${h.top}%`, left: `${h.left}%` }}
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileTap={{ scale: 1.4 }}
                  aria-label="Поймать сердечко"
                >
                  ❤
                </motion.button>
              ))}
          </AnimatePresence>

          {state !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
              {state === "won" && (
                <>
                  <p className="text-5xl" aria-hidden>
                    🏆
                  </p>
                  <p className="font-serif text-2xl font-bold text-foreground text-balance">
                    Победа! Ты поймала {score} сердечек!
                  </p>
                  <p className="text-muted-foreground">Ты покорила моё сердце ❤️</p>
                </>
              )}
              {state === "lost" && (
                <>
                  <p className="text-5xl" aria-hidden>
                    🌸
                  </p>
                  <p className="font-serif text-2xl font-bold text-foreground text-balance">
                    Почти получилось! Счёт: {score}
                  </p>
                  <p className="text-muted-foreground">Попробуй ещё разок, у тебя всё выйдет!</p>
                </>
              )}
              {state === "idle" && (
                <>
                  <p className="text-5xl animate-heartbeat text-primary" aria-hidden>
                    ❤
                  </p>
                  <p className="font-serif text-xl font-semibold text-foreground text-balance">
                    Готова ловить любовь?
                  </p>
                </>
              )}
              <button
                onClick={start}
                className="glow-ring rounded-full bg-primary px-8 py-3 text-base font-bold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
              >
                {state === "idle" ? "Начать игру" : "Играть снова"}
              </button>
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
