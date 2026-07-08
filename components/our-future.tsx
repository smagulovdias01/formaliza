"use client"

import { motion } from "framer-motion"
import { futureCards } from "@/lib/content"
import { Section } from "@/components/section"

export function OurFuture() {
  return (
    <Section id="future" eyebrow="Наше будущее" title="Всё, что нас ждёт впереди">
      <div className="relative mx-auto max-w-3xl">
        {/* вертикальная линия */}
        <div
          className="absolute left-6 top-2 bottom-2 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2"
          aria-hidden
        />
        <div className="flex flex-col gap-6">
          {futureCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`relative flex items-center gap-4 pl-16 md:w-1/2 md:pl-0 ${
                i % 2 === 0 ? "md:ml-0 md:pr-10 md:text-right" : "md:ml-auto md:pl-10"
              }`}
            >
              {/* точка */}
              <span
                className={`glow-ring absolute left-6 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-lg md:left-auto ${
                  i % 2 === 0 ? "md:right-0 md:translate-x-1/2" : "md:left-0 md:-translate-x-1/2"
                }`}
                aria-hidden
              >
                {card.emoji}
              </span>
              <div className="glass w-full rounded-2xl p-5">
                <h3 className="font-serif text-xl font-bold text-foreground">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
