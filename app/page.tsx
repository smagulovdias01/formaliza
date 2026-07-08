import { AchievementsProvider } from "@/components/achievements-provider"
import { LoadingScreen } from "@/components/loading-screen"
import { FloatingHearts } from "@/components/floating-hearts"
import { Hero } from "@/components/hero"
import { RomanticQuotes } from "@/components/romantic-quotes"
import { DailyCompliment } from "@/components/daily-compliment"
import { SurpriseBox } from "@/components/surprise-box"
import { StarWishes } from "@/components/star-wishes"
import { LoveMeter } from "@/components/love-meter"
import { HeartGame } from "@/components/heart-game"
import { OurFuture } from "@/components/our-future"
import { LoveNotebook } from "@/components/love-notebook"
import { AchievementsShowcase } from "@/components/achievements-showcase"
import { NAME } from "@/lib/content"

export default function Page() {
  return (
    <AchievementsProvider>
      <LoadingScreen />
      <FloatingHearts />
      <main className="relative">
        <Hero />
        <RomanticQuotes />
        <DailyCompliment />
        <SurpriseBox />
        <LoveMeter />
        <StarWishes />
        <HeartGame />
        <OurFuture />
        <LoveNotebook />
        <AchievementsShowcase />

        <footer className="px-5 pb-16 pt-6 text-center">
          <p className="text-5xl animate-heartbeat text-primary" aria-hidden>
            ❤
          </p>
          <p className="mt-4 font-serif text-xl font-semibold text-foreground text-balance">
            Сделано с любовью для {NAME}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Ты — моя любовь навсегда ∞</p>
          <p className="mt-3 font-serif text-base font-semibold text-primary">
            С любовью, твой Диас
          </p>
        </footer>
      </main>
    </AchievementsProvider>
  )
}
