import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Hero, BookBand, Work, Ventures, Research, Recognition, Press, Contact } from "@/components/home/home-sections"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <div className="site min-h-screen bg-(--s-bg)">
      <Navigation />
      <main>
        <Hero />
        <BookBand />
        <Work />
        <Ventures />
        <Research />
        <Recognition />
        <Press />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
