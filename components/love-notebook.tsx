"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Section } from "@/components/section"

type Note = { id: number; text: string; date: string }
const STORAGE_KEY = "maliza-notes"

export function LoveNotebook() {
  const [notes, setNotes] = useState<Note[]>([])
  const [draft, setDraft] = useState("")
  const loadedRef = useRef(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setNotes(JSON.parse(raw) as Note[])
    } catch {
      // игнорируем
    }
    loadedRef.current = true
  }, [])

  useEffect(() => {
    if (!loadedRef.current) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    } catch {
      // игнорируем
    }
  }, [notes])

  const addNote = () => {
    const text = draft.trim()
    if (!text) return
    const note: Note = {
      id: Date.now(),
      text,
      date: new Date().toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    }
    setNotes((prev) => [note, ...prev])
    setDraft("")
  }

  const removeNote = (id: number) => {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      if (e.nativeEvent.isComposing || e.keyCode === 229) return
      e.preventDefault()
      addNote()
    }
  }

  return (
    <Section id="notebook" eyebrow="Оставь сообщение" title="Твой личный блокнот желаний">
      <div className="mx-auto max-w-2xl">
        <div className="glass glow-ring rounded-3xl p-6 md:p-8">
          <label htmlFor="note-input" className="mb-2 block text-sm font-bold text-foreground">
            Напиши здесь свои мысли, мечты или пожелания 🌸
          </label>
          <textarea
            id="note-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Дорогой дневник, сегодня я мечтаю о…"
            rows={3}
            className="w-full resize-none rounded-2xl border border-border bg-card/70 px-4 py-3 text-base text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
          />
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Сохраняется на этом устройстве</span>
            <button
              onClick={addNote}
              disabled={!draft.trim()}
              className="glow-ring rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Сохранить запись
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <AnimatePresence initial={false}>
            {notes.map((note) => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="glass flex items-start justify-between gap-3 rounded-2xl p-4"
              >
                <div className="min-w-0">
                  <p className="whitespace-pre-wrap break-words text-base leading-relaxed text-foreground">
                    {note.text}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-muted-foreground">{note.date}</p>
                </div>
                <button
                  onClick={() => removeNote(note.id)}
                  aria-label="Удалить запись"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-accent"
                >
                  ✕
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          {notes.length === 0 && (
            <p className="py-6 text-center text-sm text-muted-foreground">
              Здесь пока пусто. Оставь первую тёплую запись! ✍️
            </p>
          )}
        </div>
      </div>
    </Section>
  )
}
