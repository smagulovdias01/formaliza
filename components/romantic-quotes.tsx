"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { quotes } from "@/lib/content"
import { Section } from "@/components/section"

export function RomanticQuotes() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  return (
    <Section id="quotes" eyebrow="Романтические цитаты" title="Слова, что живут в моём сердце">
      <div className="glass glow-ring mx-auto flex min-h-52 max-w-3xl items-center justify-center rounded-3xl p-8 md:p-12">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="mb-4 block text-3xl text-primary" aria-hidden>
              ❝
            </span>
            <p className="font-serif text-2xl font-medium leading-relaxed text-foreground text-balance md:text-3xl">
              {quotes[index]}
            </p>
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {quotes.map((_, i) => (
          <span
            key={i}
            className={`h-2 rounded-full transition-all duration-500 ${
              i === index ? "w-6 bg-primary" : "w-2 bg-border"
            }`}
            aria-hidden
          />
        ))}
      </div>
    </Section>
  )
}
