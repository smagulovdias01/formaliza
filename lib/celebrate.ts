import confetti from "canvas-confetti"

const COLORS = ["#e94f6a", "#f4a6b8", "#f7d774", "#ffb3c1", "#ff8fa3"]

/** Праздничный салют из сердечек и конфетти */
export function celebrate() {
  const heart = confetti.shapeFromText ? confetti.shapeFromText({ text: "❤️", scalar: 2 }) : undefined

  const defaults: confetti.Options = {
    spread: 360,
    ticks: 90,
    gravity: 0.8,
    decay: 0.94,
    startVelocity: 28,
    colors: COLORS,
  }

  confetti({
    ...defaults,
    particleCount: 40,
    scalar: 2,
    shapes: heart ? [heart] : ["circle"],
    origin: { y: 0.6 },
  })
  confetti({
    ...defaults,
    particleCount: 60,
    scalar: 1,
    origin: { y: 0.6 },
  })
}

/** Дождь из конфетти с двух сторон */
export function celebrateBurst() {
  const end = Date.now() + 900
  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 60,
      origin: { x: 0 },
      colors: COLORS,
    })
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 60,
      origin: { x: 1 },
      colors: COLORS,
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
}
