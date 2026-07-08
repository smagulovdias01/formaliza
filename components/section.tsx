"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string
  eyebrow?: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl scroll-mt-24 px-5 py-14 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-8 text-center"
      >
        {eyebrow && (
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        )}
        <h2 className="font-serif text-3xl font-bold text-foreground text-balance md:text-4xl">
          {title}
        </h2>
      </motion.div>
      {children}
    </section>
  )
}
